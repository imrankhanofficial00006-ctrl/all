/**
———–·「 Information 」·–———
✧ bot name: Elysia
✧ creator/dev: Elysia
✧ channel: https://whatsapp.com/channel/0029Vb8iM1JIN9irRpFgjX1k
————–· 「 YT: Elysia 」·–————
 */

const pluginConfig = {
  name: "balikteks",
  alias: [],
  category: "tools",
  description: "Membalik urutan huruf pada teks",
  usage: ".balikteks <teks>",
  example: ".balikteks Abdul MD",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};
async function handler(m) {
  const txt = (m.text || m.quoted?.body || "").trim();
  if (!txt) return m.reply("✦ 「 🔄 *BALIK TEKS* 」\n\n✧ Format: *.balikteks <teks>*");
  return m.reply(Array.from(txt).reverse().join(""));
}
export default { config: pluginConfig, handler };
