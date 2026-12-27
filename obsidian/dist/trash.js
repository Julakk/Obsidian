import { createElement as h, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ServerContentBlock, useCurrentServerUuid } from '@pterodactyl/sdk';
import { http } from '@pterodactyl/sdk/api';

export const CSS_TRASH = `
.obt-kartu{border:1px solid var(--border,#2a2a40);background:var(--card,#100f22);border-radius:12px;padding:12px 14px;margin-bottom:10px}
.obt-kecil{font-size:12px;opacity:.7;overflow-wrap:anywhere}
.obt-nama{font-weight:700;overflow-wrap:anywhere}
.obt-aksi{display:flex;gap:8px;margin-top:10px}
.obt-tombol{flex:1;min-height:38px;border:0;border-radius:9px;font-weight:700;color:#fff;cursor:pointer;background:var(--ob-aksen,#8b5cf6)}
.obt-tombol.obt-merah{background:#dc2626}
.obt-tombol:disabled{opacity:.5}
`;

function ukuran(b) {
    if (b < 1024) return `${b} B`;
    if (b < 1048576) return `${(b / 1024).toFixed(1)} KiB`;

    return `${(b / 1048576).toFixed(1)} MiB`;
}

const tanggal = (ms) => (ms ? new Date(ms).toLocaleString('id-ID', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '-');

export function HalamanTrash() {
    const uuid = useCurrentServerUuid();
    const alamat = `/api/client/servers/${uuid}/extensions/obsidian/trash`;
    const [yakin, setYakin] = useState('');
    const [sibuk, setSibuk] = useState(false);
    const [pesan, setPesan] = useState('');
    const { data, isPending, isError, refetch } = useQuery({
        queryKey: ['obsidian-trash', uuid],
        queryFn: async () => (await http.get(alamat)).data,
        enabled: Boolean(uuid),
        staleTime: 0,
        refetchOnMount: 'always',
    });

    async function kirim(tujuan, isi, sukses) {
        setSibuk(true);
        setYakin('');
        try {
            await http.post(`${alamat}/${tujuan}`, isi);
            setPesan(sukses);
        } catch (e) {
            setPesan(e?.response?.status === 403 ? 'Kamu tidak punya izin untuk itu.' : e?.response?.data?.message || 'Gagal. Coba lagi.');
        }
        await refetch();
        setSibuk(false);
    }

    // Hapus permanen perlu dua kali tekan.
    const tombolHapus = (kunci, label, nama, kelas = '') => h('button', {
        type: 'button', className: `obt-tombol obt-merah ${kelas}`, disabled: sibuk,
        onClick: () => (yakin === kunci ? kirim('delete', { names: nama }, 'Dihapus permanen.') : setYakin(kunci)),
    }, yakin === kunci ? 'Yakin? Tekan lagi' : label);

    let isi;
    if (isError) isi = h('div', { className: 'obt-kartu' }, 'Gagal memuat Trash. Pastikan node server bisa dihubungi.');
    else if (isPending) isi = h('div', { className: 'obt-kartu' }, 'Memuat…');
    else {
        isi = [
            h('div', { key: 'info', className: 'obt-kartu obt-kecil' }, `File yang dihapus disimpan ${data.days} hari, lalu dihapus permanen. Isi Trash tetap memakai kuota disk.`),
            pesan && h('div', { key: 'pesan', className: 'obt-kartu', role: 'status' }, pesan),
            data.items.length === 0 && h('div', { key: 'kosong', className: 'obt-kartu' }, 'Trash kosong.'),
            ...data.items.map((it) => h('div', { key: it.name, className: 'obt-kartu' },
                h('div', { className: 'obt-nama' }, h(IkonItem, { folder: it.folder }), it.original.split('/').pop()),
                h('div', { className: 'obt-kecil' }, [`/${it.original}`, tanggal(it.deleted), !it.folder && ukuran(it.size)].filter(Boolean).join(' · ')),
                h('div', { className: 'obt-aksi' },
                    h('button', { type: 'button', className: 'obt-tombol', disabled: sibuk, onClick: () => kirim('restore', { name: it.name }, `Dipulihkan: /${it.original}`) }, 'Pulihkan'),
                    tombolHapus(it.name, 'Hapus', [it.name])))),
            data.items.length > 1 && h('div', { key: 'semua', className: 'obt-aksi' }, tombolHapus('*', 'Kosongkan Trash', data.items.map((i) => i.name))),
        ];
    }

    return h(ServerContentBlock, { title: 'Trash' }, isi);
}

function IkonItem({ folder }) {
    return h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinejoin: 'round', 'aria-hidden': true, style: { display: 'inline', verticalAlign: '-2px', marginRight: 8 } },
        h('path', { d: folder ? 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z' : 'M6 3h8l4 4v14H6ZM14 3v4h4' }));
}

