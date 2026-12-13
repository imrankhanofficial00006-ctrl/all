/**
 * hitung-faktorial — Hitung faktorial
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "hitung-faktorial",
  alias: ["faktorial"],
  category: "tools",
  description: "Hitung faktorial",
  usage: ".hitung-faktorial",
  example: ".hitung-faktorial",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m,{text}){
  const n=parseInt(String(text||'').trim());
  if(isNaN(n)||n<0||n>170) return m.reply('Format: .hitung-faktorial <0-170>');
  let r=1; for(let i=2;i<=n;i++) r*=i;
  return m.reply(`🔢 *FAKTORIAL*\n\n${n}! = *${r}*`);
}
export { pluginConfig as config, handler };
