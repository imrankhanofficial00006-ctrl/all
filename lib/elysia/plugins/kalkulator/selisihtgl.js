/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "selisihtgl",
  alias: [],
  category: "kalkulator",
  description: 'Hitung selisih hari 2 tanggal (.selisihtgl 2026-01-01 2026-12-31)',
  usage: '.selisihtgl',
  example: '.selisihtgl',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const [a,b]=(m.text||"").split(/\s+/);const d1=new Date(a),d2=new Date(b);if(isNaN(d1)||isNaN(d2))return m.reply("Format: .selisihtgl YYYY-MM-DD YYYY-MM-DD");return m.reply(`📅 Selisih: *${Math.round(Math.abs(d2-d1)/86400000)} hari*`);
}

export { pluginConfig as config, handler };
