/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
const pluginConfig = {
  name: "cekprima",
  alias: [],
  category: "kalkulator",
  description: 'Cek apakah suatu bilangan adalah prima',
  usage: '.cekprima',
  example: '.cekprima',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  const n=parseInt(m.text,10);if(!n||n<2)return m.reply("Masukkan angka >= 2!");let p=true;for(let i=2;i*i<=n;i++)if(n%i===0){p=false;break;}return m.reply(`🔢 *${n}* adalah *${p?"Bilangan Prima ✅":"Bukan Bilangan Prima ❌"}*`);
}

export { pluginConfig as config, handler };
