// cr: Abdul MD — ported from Elysia Assistant V5 (tools/dedupe.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "dedupe",
  "command": [
    "dedupe"
  ],
  "category": "tools",
  "desc": "Hapus baris duplikat dari daftar teks",
  "usage": ".dedupe",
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
module.exports = __hm.plugin("tools/dedupe", __meta)
