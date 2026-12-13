// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_deepvoice.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_deepvoice",
  "command": [
    "fx_deepvoice"
  ],
  "category": "audio",
  "desc": "Efek suara berat Deep Voice",
  "usage": ".fx_deepvoice (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_deepvoice", __meta)
