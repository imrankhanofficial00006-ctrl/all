// cr: Abdul MD — ported from Elysia Assistant V5 (devtools/reverseword.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "reverseword",
  "command": [
    "reverseword"
  ],
  "category": "tools",
  "desc": "Balik urutan huruf/teks",
  "usage": ".reverseword <input>",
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
module.exports = __hm.plugin("devtools/reverseword", __meta)
