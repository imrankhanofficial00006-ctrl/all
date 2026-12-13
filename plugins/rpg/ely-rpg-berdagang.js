// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-berdagang.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "berdagang",
  "command": [
    "berdagang",
    "dagang"
  ],
  "category": "rpg",
  "desc": "Fitur RPG berdagang",
  "usage": ".berdagang",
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
module.exports = __hm.plugin("rpg/rpg-berdagang", __meta)
