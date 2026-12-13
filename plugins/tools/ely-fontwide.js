// cr: Abdul MD — ported from Elysia Assistant V5 (tools/fontwide.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fontwide",
  "command": [
    "fontwide"
  ],
  "category": "tools",
  "desc": "Ubah teks menjadi huruf Vaporwave Lebar",
  "usage": ".fontwide <teks>",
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
module.exports = __hm.plugin("tools/fontwide", __meta)
