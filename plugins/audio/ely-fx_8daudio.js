// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_8daudio.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_8daudio",
  "command": [
    "fx_8daudio"
  ],
  "category": "audio",
  "desc": "Efek audio 8D berputar kiri-kanan",
  "usage": ".fx_8daudio (reply audio)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 3,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("audiofx/fx_8daudio", __meta)
