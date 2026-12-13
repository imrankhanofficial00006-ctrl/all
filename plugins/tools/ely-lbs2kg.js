// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/lbs2kg.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "lbs2kg",
  "command": [
    "lbs2kg"
  ],
  "category": "tools",
  "desc": "Konversi Pound (lbs) ke Kilogram",
  "usage": ".lbs2kg",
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
module.exports = __hm.plugin("kalkulator/lbs2kg", __meta)
