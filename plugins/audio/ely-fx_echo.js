// cr: Abdul MD — ported from Elysia Assistant V5 (audiofx/fx_echo.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "fx_echo",
  "command": [
    "fx_echo"
  ],
  "category": "audio",
  "desc": "Efek pantulan suara Echo",
  "usage": ".fx_echo (reply audio)",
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
module.exports = __hm.plugin("audiofx/fx_echo", __meta)
