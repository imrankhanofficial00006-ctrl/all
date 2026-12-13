// cr: Abdul MD — ported from Elysia Assistant V5 (devtools/hexrgb.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hexrgb",
  "command": [
    "hexrgb"
  ],
  "category": "tools",
  "desc": "Konversi warna Hex ke RGB (#ff69b4)",
  "usage": ".hexrgb <input>",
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
module.exports = __hm.plugin("devtools/hexrgb", __meta)
