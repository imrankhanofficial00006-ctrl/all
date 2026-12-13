// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-market.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "market-utama",
  "command": ["market-utama","pasar2","mjual2","mbeli2","mtarik2","mku2"],
  "category": "rpg",
  "desc": "Fitur RPG market-utama",
  "usage": ".market-utama",
  "owner": false,
  "group": true,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("rpg/rpg-market", __meta)
