// cr: Abdul MD — ported from Elysia Assistant V5 (fun/ceksabarv3.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ceksabarv3",
  "command": [
    "ceksabarv3"
  ],
  "category": "fun",
  "desc": "Cek tingkat kesabaran kamu",
  "usage": ".ceksabar [nama]",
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
module.exports = __hm.plugin("fun/ceksabarv3", __meta)
