// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/kg2lbs.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "kg2lbs",
  "command": [
    "kg2lbs"
  ],
  "category": "tools",
  "desc": "Konversi Kilogram ke Pound (lbs)",
  "usage": ".kg2lbs",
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
module.exports = __hm.plugin("kalkulator/kg2lbs", __meta)
