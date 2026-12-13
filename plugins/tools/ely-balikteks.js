// cr: Abdul MD — ported from Elysia Assistant V5 (tools/balikteks.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "balikteks",
  "command": [
    "balikteks"
  ],
  "category": "tools",
  "desc": "Membalik urutan huruf pada teks",
  "usage": ".balikteks <teks>",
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
module.exports = __hm.plugin("tools/balikteks", __meta)
