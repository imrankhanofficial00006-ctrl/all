// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-endorse.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "endorse",
  "command": ["endorse2","fyp2","verified2"],
  "category": "rpg",
  "desc": "Fitur RPG endorse",
  "usage": ".endorse",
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
module.exports = __hm.plugin("rpg/rpg-endorse", __meta)
