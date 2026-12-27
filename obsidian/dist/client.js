import { createElement as h, useState } from 'react';
import { Can, useCurrentUser } from '@pterodactyl/sdk';
import { bacaMasaAktif, status, tautanDiscord, alamatSftp } from './masa.js';
import { CSS_PLAYERS, JumlahPemain, HalamanPlayers } from './players.js';
import { CSS_MONITORING, HalamanMonitoring } from './monitoring.js';
import { CSS_TRASH, HalamanTrash } from './trash.js';

const CSS = `
.obf-kartu{border:1px solid var(--border,#23232c);background:var(--card,#0d0d11);border-radius:14px;padding:14px 16px;margin-bottom:12px}
.obf-baris{display:flex;gap:12px;align-items:center;justify-content:space-between}
.obf-judul{font-size:20px;font-weight:800}
.obf-kecil{font-size:12px;opacity:.65}
.obf-jalur{height:6px;border-radius:99px;background:rgba(148,163,184,.18);margin-top:10px;overflow:hidden}
.obf-isi{height:100%;border-radius:99px}
.obf-tombol{display:inline-flex;align-items:center;justify-content:center;padding:9px 18px;border-radius:10px;font-weight:700;font-size:14px;color:#fff;background:var(--ob-g,#8b5cf6)}
.obf-tombol:hover{filter:brightness(1.12);color:#fff}
.obf-cepat{display:flex;gap:8px;margin-top:8px;width:100%}
.obf-cepat>*{flex:1;display:flex;align-items:center;justify-content:center;min-height:40px;border:1px solid var(--border,#23232c);background:var(--card,#0d0d11);border-radius:14px;color:inherit;font-weight:700;font-size:13px;letter-spacing:.06em}
.obf-lencana{display:inline-block;margin-left:10px;padding:2px 9px;border-radius:99px;border:1px solid currentColor;font-size:11px;font-weight:600;white-space:nowrap}
`;

/** "ip:port" utama milik server, atau '' kalau belum ada. */
export function alamatIp(server) {
    const a = server?.attributes?.relationships?.allocations?.data?.map((x) => x.attributes).find((x) => x.is_default);

    return a ? `${a.ip_alias || a.ip}:${a.port}` : '';
}

function TombolCepat({ data }) {
    const user = useCurrentUser();
    const [pesan, setPesan] = useState('');
    const ip = alamatIp(data);
    const sftp = alamatSftp(user?.username, data);

    async function salin() {
        try {
            await navigator.clipboard.writeText(ip);
            setPesan('TERSALIN');
        } catch {
            setPesan(ip);
        }
        setTimeout(() => setPesan(''), 2500);
    }

    return h('div', { className: 'obf-cepat' },
        ip && h('button', { type: 'button', onClick: salin }, pesan || 'SALIN IP'),
        sftp && h(Can, { action: 'file.sftp' }, h('a', { href: sftp }, 'SFTP')));
}

export default {
    setup({ slots, screens, config }) {
        if (!document.getElementById('obf-css')) {
            const gaya = document.createElement('style');
            gaya.id = 'obf-css';
            gaya.textContent = CSS + CSS_PLAYERS + CSS_MONITORING + CSS_TRASH;
            document.head.append(gaya);
        }

        const batas = Number(config.warn_days) || 7;

        slots.register('server.console.before', function KartuMasaAktif({ data }) {
            const info = bacaMasaAktif(data?.attributes?.description);
            if (!info) return null;

            const { warna, label } = status(info.hari, batas);
            const lebar = Math.max(0, Math.min(info.hari / 30, 1)) * 100;
            const url = tautanDiscord(config);

            return h('div', { className: 'obf-kartu' },
                h('div', { className: 'obf-baris' },
                    h('div', null,
                        h('div', { className: 'obf-kecil' }, 'Masa aktif server'),
                        h('div', { className: 'obf-judul', style: { color: warna } }, label),
                        h('div', { className: 'obf-kecil' }, `Berlaku sampai ${info.teks}`)),
                    url && h('a', { className: 'obf-tombol', href: url, target: '_blank', rel: 'noopener noreferrer' }, 'Perpanjang')),
                h('div', { className: 'obf-jalur' },
                    h('div', { className: 'obf-isi', style: { width: `${lebar}%`, background: warna } })));
        });

        slots.register('dashboard.serverRow.name.after', function LencanaMasaAktif({ data }) {
            const info = bacaMasaAktif(data?.attributes?.description);
            if (!info) return null;

            const { warna, label } = status(info.hari, batas);

            return h('span', { className: 'obf-lencana', style: { color: warna } }, label);
        });
        slots.register('dashboard.serverRow.name.after', JumlahPemain);
        slots.register('server.console.power.after', TombolCepat);

        const pma = /^https:\/\//i.test(config.phpmyadmin_url || '') ? config.phpmyadmin_url : '';
        if (pma) {
            slots.register('server.databases.before', () => h('div', { style: { textAlign: 'right', padding: '12px 16px 0' } },
                h('a', { className: 'obf-tombol', href: pma, target: '_blank', rel: 'noopener noreferrer' }, 'Buka phpMyAdmin')));
        }

        screens.register('monitoring', () => Promise.resolve({ default: HalamanMonitoring }));
        screens.register('trash', () => Promise.resolve({ default: HalamanTrash }));
        screens.register('players', () => Promise.resolve({ default: HalamanPlayers }));
    },
};
