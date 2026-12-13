// cr: Abdul MD — ported from Elysia Assistant V5 (fun/cekgantengv3.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekgantengv3",
  "command": [
    "cekgantengv3"
  ],
  "category": "fun",
  "desc": "Cek tingkat kegantengan seseorang",
  "usage": ".cekganteng [nama]",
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
module.exports = __hm.plugin("fun/cekgantengv3", __meta)
