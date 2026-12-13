// cr: Abdul MD — ported from Elysia Assistant V5 (kalkulator/pangkatv3.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "pangkatv3",
  "command": [
    "pangkatv3"
  ],
  "category": "tools",
  "desc": "Hitung bilangan berpangkat (.pangkat 2 10)",
  "usage": ".pangkat",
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
module.exports = __hm.plugin("kalkulator/pangkatv3", __meta)
