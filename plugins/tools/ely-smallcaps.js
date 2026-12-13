// cr: Abdul MD — ported from Elysia Assistant V5 (tools/smallcaps.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "smallcaps",
  "command": [
    "smallcaps"
  ],
  "category": "tools",
  "desc": "Ubah teks menjadi gaya Small Caps",
  "usage": ".smallcaps",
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
module.exports = __hm.plugin("tools/smallcaps", __meta)
