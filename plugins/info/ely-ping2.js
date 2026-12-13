// cr: Abdul MD — ported from Elysia Assistant V5 (main/ping2.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "ping2",
  "command": [
    "ping2",
    "speed2",
    "p2",
    "latency2",
    "sys2",
    "status2"
  ],
  "category": "info",
  "desc": "Cek performa dan status sistem bot secara real-time",
  "usage": ".ping2",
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
module.exports = __hm.plugin("main/ping2", __meta)
