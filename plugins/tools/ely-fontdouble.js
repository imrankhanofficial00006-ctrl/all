// cr: Abdul MD — ported from Elysia Assistant V5 (tools/fontdouble.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fontdouble",
  "command": [
    "fontdouble"
  ],
  "category": "tools",
  "desc": "Ubah teks menjadi huruf Double-Struck",
  "usage": ".fontdouble <teks>",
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
module.exports = __hm.plugin("tools/fontdouble", __meta)
