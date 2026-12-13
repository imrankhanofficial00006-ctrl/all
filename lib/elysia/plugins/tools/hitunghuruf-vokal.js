/**
 * hitunghuruf-vokal — Hitung huruf vokal
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "hitunghuruf-vokal",
  alias: ["vokal", "vowel"],
  category: "tools",
  description: "Hitung huruf vokal",
  usage: ".hitunghuruf-vokal halo",
  example: ".hitunghuruf-vokal halo",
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
  if(!t) return m.reply('Format: .hitunghuruf-vokal <teks>');
  const v = (t.match(/[aiueoAIUEO]/g)||[]).length;
  return m.reply(`🔤 *HURUF VOKAL*\n\nTeks: ${t}\nTotal vokal: *${v}*`);
}

export { pluginConfig as config, handler };
