/**
 * zalgo — Buat teks bergaya glitch/zalgo
 * Filler plugin v5 (non-esensial: util teks / fun / info / kalkulator mini).
 */
const pluginConfig = {
  name: "zalgo",
  alias: ["glitch"],
  category: "tools",
  description: "Buat teks bergaya glitch/zalgo",
  usage: ".zalgo <teks>",
  example: ".zalgo contoh",
  isOwner: false,
  isPremium: false,
  isGroup: false,
  isPrivate: false,
  cooldown: 3,
  energi: 0,
  isEnabled: true,
};

const compute = (t) => {
    if (!t) return "Kirim teks";
    const m = ["̐","̑","̒","̔","̐","҆","̄","̅","̆","̇"];
    return [...t].map((c) => c + m[Math.floor(Math.random()*m.length)] + m[Math.floor(Math.random()*m.length)]).join("");
  };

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
