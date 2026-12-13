/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */
const pluginConfig = {
  name: "dedupe",
  alias: [],
  category: "tools",
  description: 'Hapus baris duplikat dari daftar teks',
  usage: '.dedupe',
  example: '.dedupe',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  if(!m.text)return m.reply("Masukkan beberapa baris teks!");return m.reply([...new Set(m.text.split("\n").map(s=>s.trim()).filter(Boolean))].join("\n"));
}

export { pluginConfig as config, handler };
