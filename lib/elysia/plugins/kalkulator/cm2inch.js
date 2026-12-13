/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "cm2inch",
  alias: [],
  category: "kalkulator",
  description: 'Konversi Sentimeter ke Inci',
  usage: '.cm2inch',
  example: '.cm2inch',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const v=Number(m.text);if(!v)return m.reply("Contoh: .cm2inch 170");return m.reply(`📏 *${v} cm* = *${(v/2.54).toFixed(2)} inci*`);
}

export { pluginConfig as config, handler };
