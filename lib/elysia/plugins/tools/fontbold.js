/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */
const pluginConfig = {
  name: "fontbold",
  alias: [],
  category: "tools",
  description: 'Ubah teks menjadi huruf Bold Unicode',
  usage: '.fontbold <teks>',
  example: '.fontbold <teks>',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {

  if (!m.text) return m.reply("Masukkan teks! Contoh: `.fontbold Abdul MD`");
  const out = [...m.text].map(c => {
    const code = c.charCodeAt(0);
    if (code >= 65 && code <= 90) return String.fromCodePoint(119808 + (code - 65));
    if (code >= 97 && code <= 122) return String.fromCodePoint(119834 + (code - 97));
    return c;
  }).join("");
  return m.reply(out);

}

export { pluginConfig as config, handler };
