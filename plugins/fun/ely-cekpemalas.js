// cr: Abdul MD — ported from Elysia Assistant V5 (cek/cekpemalas.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekpemalas",
  "command": [
    "cekpemalas",
    "pemalas"
  ],
  "category": "fun",
  "desc": "Cek tingkat kemalasan (radar hiburan interaktif)",
  "usage": ".cekpemalas [@user / reply / nama]",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("cek/cekpemalas", __meta)
