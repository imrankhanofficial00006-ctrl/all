// cr: Abdul MD — ported from Elysia Assistant V5 (tools/fontitalic.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fontitalic",
  "command": [
    "fontitalic"
  ],
  "category": "tools",
  "desc": "Ubah teks menjadi huruf Italic Unicode",
  "usage": ".fontitalic <teks>",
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
module.exports = __hm.plugin("tools/fontitalic", __meta)
