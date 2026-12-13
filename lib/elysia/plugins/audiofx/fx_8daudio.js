/**
———–·「 Information 」·–———
✧ bot name: Abdul MD
✧ getsc & website: arthazyspace.my.id
✧ creator/dev: arthazy
✧ channel: https://whatsapp.com/channel/0029Vb8kDyn4Crfg144efj1O
————–· 「 YT: ARTHAZYY 」·–————
 */
import { runAudioEffect } from "../../src/lib/features/elysia-audiofx.js";
const pluginConfig = {
  name: "fx_8daudio",
  alias: [],
  category: "audiofx",
  description: 'Efek audio 8D berputar kiri-kanan',
  usage: '.fx_8daudio (reply audio)',
  example: '.fx_8daudio (reply audio)',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  await runAudioEffect(m, sock, 'apulsator=hz=0.125', 'Efek audio 8D berputar kiri-kanan');
}

export { pluginConfig as config, handler };
