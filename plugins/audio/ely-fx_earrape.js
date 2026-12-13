// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_earrape.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_earrape",
  "command": [
    "fx_earrape"
  ],
  "category": "audio",
  "desc": "Efek volume super keras Earrape",
  "usage": ".fx_earrape (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_earrape", __meta)
