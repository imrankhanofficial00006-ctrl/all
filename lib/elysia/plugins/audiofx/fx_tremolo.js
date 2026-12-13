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
  name: "fx_tremolo",
  alias: [],
  category: "audiofx",
  description: 'Efek volume berdenyut Tremolo',
  usage: '.fx_tremolo (reply audio)',
  example: '.fx_tremolo (reply audio)',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  await runAudioEffect(m, sock, 'tremolo=f=8:d=0.7', 'Efek volume berdenyut Tremolo');
}

export { pluginConfig as config, handler };
