// cr: Abdul MD — ported from Elysia Assistant V5 (devtools/bindec.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "bindec",
  "command": [
    "bindec"
  ],
  "category": "tools",
  "desc": "Konversi Biner ke teks",
  "usage": ".bindec <input>",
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
module.exports = __hm.plugin("devtools/bindec", __meta)
