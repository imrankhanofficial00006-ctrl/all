// cr: Abdul MD — ported from Elysia Assistant V5 (tools/cekpalindrom.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekpalindrom",
  "command": [
    "cekpalindrom",
    "palindrom"
  ],
  "category": "tools",
  "desc": "Cek apakah palindrom",
  "usage": ".cekpalindrom kasur rusak",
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
module.exports = __hm.plugin("tools/cekpalindrom", __meta)
