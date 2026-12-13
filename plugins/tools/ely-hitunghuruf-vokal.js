// cr: Abdul MD — ported from Elysia Assistant V5 (tools/hitunghuruf-vokal.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitunghuruf-vokal",
  "command": [
    "hitunghuruf-vokal",
    "vokal",
    "vowel"
  ],
  "category": "tools",
  "desc": "Hitung huruf vokal",
  "usage": ".hitunghuruf-vokal halo",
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
module.exports = __hm.plugin("tools/hitunghuruf-vokal", __meta)
