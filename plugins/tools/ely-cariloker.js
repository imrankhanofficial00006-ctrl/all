// cr: Abdul MD — ported from Elysia Assistant V5 (tools/cariloker.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "cariloker",
  "command": ["cariloker2","loker2"],
  "category": "tools",
  "desc": "cariloker <keyword>",
  "usage": ".cariloker <keyword>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/cariloker", __meta)
