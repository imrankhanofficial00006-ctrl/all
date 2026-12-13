// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_robot.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_robot",
  "command": [
    "fx_robot"
  ],
  "category": "audio",
  "desc": "Efek suara Robot elektronik",
  "usage": ".fx_robot (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_robot", __meta)
