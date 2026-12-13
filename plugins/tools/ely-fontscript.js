// cr: Abdul MD — ported from Elysia Assistant V5 (tools/fontscript.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fontscript",
  "command": [
    "fontscript"
  ],
  "category": "tools",
  "desc": "Ubah teks menjadi huruf Sambung (Script)",
  "usage": ".fontscript <teks>",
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
module.exports = __hm.plugin("tools/fontscript", __meta)
