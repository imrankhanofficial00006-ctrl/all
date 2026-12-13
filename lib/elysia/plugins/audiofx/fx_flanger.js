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
  name: "fx_flanger",
  alias: [],
  category: "audiofx",
  description: 'Efek modulasi Flanger',
  usage: '.fx_flanger (reply audio)',
  example: '.fx_flanger (reply audio)',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  await runAudioEffect(m, sock, 'flanger=delay=5:depth=4:speed=0.8', 'Efek modulasi Flanger');
}

export { pluginConfig as config, handler };
