// cr: Abdul MD — ported from Elysia Assistant V5 (tools/hitunghuruf-konsonan.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitunghuruf-konsonan",
  "command": [
    "hitunghuruf-konsonan",
    "konsonan",
    "consonant"
  ],
  "category": "tools",
  "desc": "Hitung huruf konsonan",
  "usage": ".hitunghuruf-konsonan halo",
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
module.exports = __hm.plugin("tools/hitunghuruf-konsonan", __meta)
