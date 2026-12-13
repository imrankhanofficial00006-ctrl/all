// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-mining.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "mining",
  "command": [
    "mining",
    "tambang",
    "nambang"
  ],
  "category": "rpg",
  "desc": "Fitur RPG mining",
  "usage": ".mining",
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
module.exports = __hm.plugin("rpg/rpg-mining", __meta)
