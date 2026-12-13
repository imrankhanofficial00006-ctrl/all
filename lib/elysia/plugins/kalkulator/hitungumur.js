/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "hitungumur",
  alias: [],
  category: "kalkulator",
  description: 'Hitung umur dari tanggal lahir (.hitungumur YYYY-MM-DD)',
  usage: '.hitungumur',
  example: '.hitungumur',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const d=new Date(m.text);if(isNaN(d))return m.reply("Format: .hitungumur 2005-08-17");const ms=Date.now()-d.getTime();const y=Math.floor(ms/31557600000);return m.reply(`🎂 Umur kamu saat ini: *${y} tahun* (${Math.floor(ms/86400000).toLocaleString("id-ID")} hari)`);
}

export { pluginConfig as config, handler };
