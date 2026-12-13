/**
 * hitunghuruf-konsonan — Hitung huruf konsonan
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "hitunghuruf-konsonan",
  alias: ["konsonan", "consonant"],
  category: "tools",
  description: "Hitung huruf konsonan",
  usage: ".hitunghuruf-konsonan halo",
  example: ".hitunghuruf-konsonan halo",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};


async function handler(m, { text }) {
  const t = String(text||'').trim();
  if(!t) return m.reply('Format: .hitunghuruf-konsonan <teks>');
  const c = (t.match(/[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/g)||[]).length;
  return m.reply(`🔤 *HURUF KONSONAN*\n\nTeks: ${t}\nTotal konsonan: *${c}*`);
}

export { pluginConfig as config, handler };
