/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
import crypto from "node:crypto";
const pluginConfig = {
  name: "bindec",
  alias: [],
  category: "devtools",
  description: 'Konversi Biner ke teks',
  usage: '.bindec <input>',
  example: '.bindec <input>',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  if(!m.text)return m.reply("Masukkan biner!");return m.reply(m.text.trim().split(/\s+/).map(b=>String.fromCharCode(parseInt(b,2))).join(""));
}

export { pluginConfig as config, handler };
