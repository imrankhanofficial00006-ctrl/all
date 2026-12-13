// cr: Abdul MD — ported from Elysia Assistant V5 (tools/hitungbmi.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitungbmi",
  "command": [
    "hitungbmi"
  ],
  "category": "tools",
  "desc": "Hitung Body Mass Index (BMI) dan kisaran berat badan ideal",
  "usage": ".hitungbmi <berat_kg> <tinggi_cm>",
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
module.exports = __hm.plugin("tools/hitungbmi", __meta)
