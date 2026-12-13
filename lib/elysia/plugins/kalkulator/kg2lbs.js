/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "kg2lbs",
  alias: [],
  category: "kalkulator",
  description: 'Konversi Kilogram ke Pound (lbs)',
  usage: '.kg2lbs',
  example: '.kg2lbs',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const v=Number(m.text);if(!v)return m.reply("Contoh: .kg2lbs 60");return m.reply(`⚖️ *${v} kg* = *${(v*2.20462).toFixed(2)} lbs*`);
}

export { pluginConfig as config, handler };
