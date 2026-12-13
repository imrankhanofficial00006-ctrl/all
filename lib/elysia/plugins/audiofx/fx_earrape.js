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
  name: "fx_earrape",
  alias: [],
  category: "audiofx",
  description: 'Efek volume super keras Earrape',
  usage: '.fx_earrape (reply audio)',
  example: '.fx_earrape (reply audio)',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  await runAudioEffect(m, sock, 'acrusher=.1:1:64:0:log,volume=3', 'Efek volume super keras Earrape');
}

export { pluginConfig as config, handler };
