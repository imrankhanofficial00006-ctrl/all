// cr: Abdul MD — ported from Elysia Assistant V5 (tools/sensor.js)
const __hm = require("../../lib/adapter/e10.js")
const __meta = {
  "name": "sensor",
  "command": [
    "sensor",
    "blurimg",
    "pixelate"
  ],
  "category": "tools",
  "desc": "Blur atau pikselasi (sensor) foto sensitif secara instan (100% lokal)",
  "usage": ".sensor [blur|pixel] [level 5-50] (reply/kirim foto)",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 4,
  "needs": {
    "apikeys": []
  }
}
module.exports = __hm.plugin("tools/sensor", __meta)
