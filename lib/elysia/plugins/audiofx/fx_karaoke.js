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
  name: "fx_karaoke",
  alias: [],
  category: "audiofx",
  description: 'Kurangi vokal untuk Karaoke',
  usage: '.fx_karaoke (reply audio)',
  example: '.fx_karaoke (reply audio)',
  isOwner: false, isPremium: false, isGroup: false, isPrivate: false,
  cooldown: 3, energi: 0, isEnabled: true,
};

async function handler(m, { sock }) {
  await runAudioEffect(m, sock, 'stereotools=mlev=0.05', 'Kurangi vokal untuk Karaoke');
}

export { pluginConfig as config, handler };
