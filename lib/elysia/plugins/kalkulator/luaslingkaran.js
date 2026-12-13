/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "luaslingkaran",
  alias: [],
  category: "kalkulator",
  description: 'Hitung luas & keliling lingkaran (.luaslingkaran jari2)',
  usage: '.luaslingkaran',
  example: '.luaslingkaran',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const r=Number(m.text);if(!r)return m.reply("Format: .luaslingkaran <r>");return m.reply(`⭕ r=${r}\n• Luas: *${(Math.PI*r*r).toFixed(2)}*\n• Keliling: *${(2*Math.PI*r).toFixed(2)}*`);
}

export { pluginConfig as config, handler };
