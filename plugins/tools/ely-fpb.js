// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/fpb.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fpb",
  "command": ["fpb2"],
  "category": "tools",
  "desc": "Hitung FPB dari 2 angka (.fpb 24 36)",
  "usage": ".fpb",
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
module.exports = __hm.plugin("kalkulator/fpb", __meta)
