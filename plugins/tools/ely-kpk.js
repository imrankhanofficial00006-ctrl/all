// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/kpk.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kpk",
  "command": ["kpk2"],
  "category": "tools",
  "desc": "Hitung KPK dari 2 angka (.kpk 12 18)",
  "usage": ".kpk",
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
module.exports = __hm.plugin("kalkulator/kpk", __meta)
