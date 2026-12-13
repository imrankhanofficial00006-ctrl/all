// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/inch2cm.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "inch2cm",
  "command": [
    "inch2cm"
  ],
  "category": "tools",
  "desc": "Konversi Inci ke Sentimeter",
  "usage": ".inch2cm",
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
module.exports = __hm.plugin("kalkulator/inch2cm", __meta)
