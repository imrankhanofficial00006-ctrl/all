// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-leaderboard.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "leaderboard",
  "command": ["leaderboard2","lb2"],
  "category": "rpg",
  "desc": "Fitur RPG leaderboard",
  "usage": ".leaderboard",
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
module.exports = __hm.plugin("rpg/rpg-leaderboard", __meta)
