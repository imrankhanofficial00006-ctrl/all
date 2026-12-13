// cr: Abdul MD — ported from Elysia Assistant V5 (tools/leetspeak.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "leetspeak",
  "command": [
    "leetspeak",
    "leet"
  ],
  "category": "tools",
  "desc": "Ubah teks jadi leetspeak",
  "usage": ".leetspeak <teks>",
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
module.exports = __hm.plugin("tools/leetspeak", __meta)
