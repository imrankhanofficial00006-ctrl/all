// cr: Abdul MD — ported from Elysia Assistant V5 (tebak/tebaklirik.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "tebaklirik",
  "command": [
    "tebaklirik",
    "tlirik"
  ],
  "category": "game",
  "desc": "Main kuis Tebak Lirik berhadiah Koin & EXP",
  "usage": ".tebaklirik",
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
module.exports = __hm.plugin("tebak/tebaklirik", __meta)
