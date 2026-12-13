/**
 * cekpalindrom — Cek apakah palindrom
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "cekpalindrom",
  alias: ["palindrom"],
  category: "tools",
  description: "Cek apakah palindrom",
  usage: ".cekpalindrom kasur rusak",
  example: ".cekpalindrom kasur rusak",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};


async function handler(m, { text }) {
  const t = String(text||'').trim().toLowerCase().replace(/\s/g,'');
  if(!t) return m.reply('Format: .cekpalindrom <teks>');
  const r = t.split('').reverse().join('');
  const ok = t === r;
  return m.reply(`🔁 *CEK PALINDROM*\n\nTeks: ${t}\nHasil: *${ok ? 'PALINDROM ✓' : 'BUKAN PALINDROM ✗'}*`);
}

export { pluginConfig as config, handler };
