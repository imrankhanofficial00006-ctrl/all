// cr: Abdul MD — ported from Elysia Assistant V5 (fun/cekhokiv3.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekhokiv3",
  "command": [
    "cekhokiv3"
  ],
  "category": "fun",
  "desc": "Cek tingkat keberuntungan hari ini",
  "usage": ".cekhoki [nama]",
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
module.exports = __hm.plugin("fun/cekhokiv3", __meta)
