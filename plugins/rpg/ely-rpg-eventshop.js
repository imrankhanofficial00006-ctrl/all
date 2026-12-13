// cr: Abdul MD — ported from Elysia Assistant V5 (rpg/rpg-eventshop.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "eventshop",
  "command": ["eventshop2","eventbuy2"],
  "category": "rpg",
  "desc": "Fitur RPG eventshop",
  "usage": ".eventshop",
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
module.exports = __hm.plugin("rpg/rpg-eventshop", __meta)
