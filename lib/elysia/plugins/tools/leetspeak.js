/**
 * leetspeak — Ubah teks jadi leetspeak
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "leetspeak",
  alias: ["leet"],
  category: "tools",
  description: "Ubah teks jadi leetspeak",
  usage: ".leetspeak <teks>",
  example: ".leetspeak contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => (t ? t.replace(/[aeiostlAEIOSTL]/g, (c) => ({a:"4",e:"3",i:"1",o:"0",s:"5",t:"7",l:"1",A:"4",E:"3",I:"1",O:"0",S:"5",T:"7",L:"1"}[c])) : "Kirim teks");

async function handler(m, { text }) {
  const t = (typeof text === "string" ? text : "").trim();
  try {
    const out = compute(t);
    return m.reply(String(out));
  } catch (e) {
    return m.reply("❌ " + (e && e.message ? e.message : String(e)));
  }
}

export { pluginConfig as config, handler };
