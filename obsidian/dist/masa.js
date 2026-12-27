const BULAN = ['januari', 'februari', 'maret', 'april', 'mei', 'juni', 'juli', 'agustus', 'september', 'oktober', 'november', 'desember'];
const POLA = /expired\s*:?\s+(\d{1,2})\s+([a-z]+)\s+(\d{4})/i;

/** "EXPIRED 28 DESEMBER 2026" -> { teks, hari }, atau null kalau tidak ada / tanggalnya ngawur. */
export function bacaMasaAktif(deskripsi, sekarang = new Date()) {
    const cocok = POLA.exec(deskripsi || '');
    if (!cocok) return null;

    const tanggal = Number(cocok[1]);
    const bulan = BULAN.indexOf(cocok[2].toLowerCase());
    const tahun = Number(cocok[3]);
    if (bulan < 0) return null;

    const akhir = Date.UTC(tahun, bulan, tanggal);
    if (new Date(akhir).getUTCDate() !== tanggal) return null;

    const hariIni = Date.UTC(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate());
    const nama = BULAN[bulan][0].toUpperCase() + BULAN[bulan].slice(1);

    return { teks: `${tanggal} ${nama} ${tahun}`, hari: Math.round((akhir - hariIni) / 86400000) };
}

export function status(hari, batas) {
    if (hari < 0) return { warna: '#f87171', label: `Lewat ${-hari} hari` };
    if (hari === 0) return { warna: '#f87171', label: 'Berakhir hari ini' };

    return { warna: hari <= batas ? '#fbbf24' : '#34d399', label: `Sisa ${hari} hari` };
}

export function tautanDiscord(config) {
    const url = config.discord_url || window.AH_CONFIG?.discord || '';

    return /^https:\/\//i.test(url) ? url : '';
}

/** sftp://user.idserver@host:port, dibuka oleh aplikasi SFTP di HP/PC. */
export function alamatSftp(username, server) {
    const { identifier, sftp_details: sftp } = server?.attributes ?? {};
    if (!username || !identifier || !sftp?.ip) return '';
    const host = sftp.ip.includes(':') ? `[${sftp.ip}]` : sftp.ip;

    return `sftp://${encodeURIComponent(username)}.${identifier}@${host}:${sftp.port}`;
}
