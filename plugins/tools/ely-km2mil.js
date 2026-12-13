// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/km2mil.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "km2mil",
  "command": [
    "km2mil"
  ],
  "category": "tools",
  "desc": "Konversi Kilometer ke Mil",
  "usage": ".km2mil",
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
module.exports = __hm.plugin("kalkulator/km2mil", __meta)
