// cr: Abdul MD — ported from Elysia Assistant V5 (tools/fontmono.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fontmono",
  "command": [
    "fontmono"
  ],
  "category": "tools",
  "desc": "Ubah teks menjadi huruf Monospace Unicode",
  "usage": ".fontmono <teks>",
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
module.exports = __hm.plugin("tools/fontmono", __meta)
