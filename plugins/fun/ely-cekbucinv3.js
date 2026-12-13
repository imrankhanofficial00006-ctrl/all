// cr: Abdul MD — ported from Elysia Assistant V5 (fun/cekbucinv3.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekbucinv3",
  "command": [
    "cekbucinv3"
  ],
  "category": "fun",
  "desc": "Cek kadar kebucinan seseorang",
  "usage": ".cekbucin [nama]",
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
module.exports = __hm.plugin("fun/cekbucinv3", __meta)
