// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/cm2inch.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cm2inch",
  "command": [
    "cm2inch"
  ],
  "category": "tools",
  "desc": "Konversi Sentimeter ke Inci",
  "usage": ".cm2inch",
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
module.exports = __hm.plugin("kalkulator/cm2inch", __meta)
