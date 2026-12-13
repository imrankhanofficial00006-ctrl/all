// cr: Abdul MD — ported from Elysia Assistant V5 (tools/spacemonster.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "spacemonster",
  "command": [
    "spacemonster",
    "spacebig"
  ],
  "category": "tools",
  "desc": "Tambah spasi ekstra antar huruf",
  "usage": ".spacemonster <teks>",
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
module.exports = __hm.plugin("tools/spacemonster", __meta)
