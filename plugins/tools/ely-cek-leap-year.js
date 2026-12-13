// cr: Abdul MD — ported from Elysia Assistant V5 (tools/cek-leap-year.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cek-leap-year",
  "command": ["cek-leap-year","leap","kabisat2"],
  "category": "tools",
  "desc": "Cek tahun kabisat",
  "usage": ".cek-leap-year",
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
module.exports = __hm.plugin("tools/cek-leap-year", __meta)
