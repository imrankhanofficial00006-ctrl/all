// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_vibrato.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_vibrato",
  "command": [
    "fx_vibrato"
  ],
  "category": "audio",
  "desc": "Efek getaran suara Vibrato",
  "usage": ".fx_vibrato (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_vibrato", __meta)
