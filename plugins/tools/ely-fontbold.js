// cr: Abdul MD — ported from Elysia Assistant V5 (tools/fontbold.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fontbold",
  "command": [
    "fontbold"
  ],
  "category": "tools",
  "desc": "Ubah teks menjadi huruf Bold Unicode",
  "usage": ".fontbold <teks>",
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
module.exports = __hm.plugin("tools/fontbold", __meta)
