// cr: Abdul MD — ported from Elysia Assistant V5 (devtools/htmldec.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "htmldec",
  "command": [
    "htmldec"
  ],
  "category": "tools",
  "desc": "Unescape entitas HTML",
  "usage": ".htmldec <input>",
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
module.exports = __hm.plugin("devtools/htmldec", __meta)
