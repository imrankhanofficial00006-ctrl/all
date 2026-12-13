/**
 * cek-leap-year — Cek tahun kabisat
 * Fitur baru Elysia v5.0 (kaguya/vanzxone style).
 */
const pluginConfig = {
  name: "cek-leap-year",
  alias: ["kabisat", "leap"],
  category: "tools",
  description: "Cek tahun kabisat",
  usage: ".cek-leap-year",
  example: ".cek-leap-year",
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m,{text}){
  const y=parseInt(String(text||'').trim());
  if(isNaN(y)||y<1) return m.reply('Format: .cek-leap-year <tahun>');
  const ok=(y%4===0&&y%100!==0)||y%400===0;
  return m.reply(`📅 *CEK KABISAT*\n\n${y} ${ok?'adalah KABISAT ✓':'bukan kabisat ✗'}`);
}
export { pluginConfig as config, handler };
