// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/luaslingkaran.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "luaslingkaran",
  "command": [
    "luaslingkaran"
  ],
  "category": "tools",
  "desc": "Hitung luas & keliling lingkaran (.luaslingkaran jari2)",
  "usage": ".luaslingkaran",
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
module.exports = __hm.plugin("kalkulator/luaslingkaran", __meta)
