// cr: Abdul MD — ported from Elysia Assistant V5 (tools/fancyunderline.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fancyunderline",
  "command": [
    "fancyunderline",
    "underline"
  ],
  "category": "tools",
  "desc": "Tambah garis bawah WhatsApp",
  "usage": ".fancyunderline <teks>",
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
module.exports = __hm.plugin("tools/fancyunderline", __meta)
