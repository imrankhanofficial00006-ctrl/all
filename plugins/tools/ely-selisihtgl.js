// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/selisihtgl.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "selisihtgl",
  "command": [
    "selisihtgl"
  ],
  "category": "tools",
  "desc": "Hitung selisih hari 2 tanggal (.selisihtgl 2026-01-01 2026-12-31)",
  "usage": ".selisihtgl",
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
module.exports = __hm.plugin("kalkulator/selisihtgl", __meta)
