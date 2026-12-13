/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "pangkatv3",
  alias: [],
  category: "kalkulator",
  description: 'Hitung bilangan berpangkat (.pangkat 2 10)',
  usage: '.pangkat',
  example: '.pangkat',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const [a,b]=(m.text||"").split(/\s+/).map(Number);if(isNaN(a)||isNaN(b)||!m.text)return m.reply("Format: .pangkat <angka> <pangkat>");return m.reply(`🧮 *${a}^${b}* = *${Math.pow(a,b).toLocaleString("id-ID")}*`);
}

export { pluginConfig as config, handler };
