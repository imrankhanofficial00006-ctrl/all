// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_reverse.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_reverse",
  "command": [
    "fx_reverse"
  ],
  "category": "audio",
  "desc": "Putar balik audio (Reverse)",
  "usage": ".fx_reverse (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_reverse", __meta)
