// cr: Abdul MD — ported from Elysia Assistant V5 (tools/hitung-faktorial.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "hitung-faktorial",
  "command": ["hitung-faktorial"],
  "category": "tools",
  "desc": "Hitung faktorial",
  "usage": ".hitung-faktorial",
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
module.exports = __hm.plugin("tools/hitung-faktorial", __meta)
