// cr: Abdul MD — ported from Elysia Assistant V5 (tools/cekkabisat.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cekkabisat",
  "command": [
    "cekkabisat"
  ],
  "category": "tools",
  "desc": "Cek apakah suatu tahun adalah tahun kabisat",
  "usage": ".cekkabisat <tahun>",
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
module.exports = __hm.plugin("tools/cekkabisat", __meta)
