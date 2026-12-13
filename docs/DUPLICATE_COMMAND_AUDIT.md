# ABDUL MD — Duplicate Command Alias Audit

**Audit Date:** 2026-12-13  
**Original Duplicate Count:** 43 duplicate command triggers (+ 1 `PART5_REMOVED` trigger `loli` in `plugins/anime/ely-loli.js`)  
**Final Duplicate Count:** 0 unintended duplicate command conflicts  
**Verification:** `node test/phase9-verify.test.js` -> `[PASS] test/phase9-verify.test.js — ALL CHECKS PASSED.`

---

## Command Priority & Runtime Dispatch Architecture

In `bot.js` (`loadPlugins()`), plugins are loaded in two stages:
1. Native / `e9` / `haimiya-bridge` plugins (`__ported = 0` or `1`) are registered first.
2. Imported `ely-*` (`lib/adapter/e10.js`, `__ported = 11`) plugins are registered afterwards; unless `plugin.override` is set, `bot.js` filters out any command already claimed by a higher-priority plugin.

While `bot.js` prevented runtime crashes via `__ported` precedence, 43 static duplicate triggers remained across `plugins/` (including collisions between two `ely-*` plugins where alphabetical filename order determined the winner) and caused `test/phase9-verify.test.js` to fail. Every duplicate has now been resolved by preserving both plugins and assigning unique non-colliding aliases to the secondary plugin.

---

## Resolved Duplicate Command Triggers (43/43)

| # | Trigger | Primary / Retained Owner | Secondary Plugin(s) | Resolution Applied |
|---|---|---|---|---|
| 1 | `yp` | `plugins/downloader/playhaimiya.js` | `plugins/downloader/ely-playelysia.js` | Reassigned `ely-playelysia.js` to `["playstream","yp2"]` |
| 2 | `jodoh` | `plugins/fun/seru.js` | `plugins/fun/ely-cekjodoh.js`, `plugins/fun/ely-jodoh.js` | Reassigned `ely-cekjodoh.js` to `["cekjodoh","match"]`; `ely-jodoh.js` to `["jodoh2","match2","shipcouple"]` |
| 3 | `match` | `plugins/fun/ely-cekjodoh.js` | `plugins/fun/ely-jodoh.js` | Removed `match` from `ely-jodoh.js` (uses `match2`) |
| 4 | `ship` | `plugins/fun/seru.js` | `plugins/fun/ely-jodoh.js` | Removed `ship` from `ely-jodoh.js` (uses `shipcouple`) |
| 5 | `poke` | `plugins/fun/gambarlucu.js` | `plugins/fun/ely-poke.js` | Reassigned `ely-poke.js` to `["colek","pokeuser"]` |
| 6 | `tebakangka` | `plugins/fun/roast-x.js` | `plugins/game/ely-tebakangka.js` | Reassigned `ely-tebakangka.js` to `["guessnum","tangka","tebakangka2"]` |
| 7 | `spaceshooter` | `plugins/game/hm-game-spaceinvaders.js` | `plugins/rich/ely-spaceshootrich.js` | Reassigned `ely-spaceshootrich.js` to `["spaceshootrich","galaxyshoot"]` |
| 8 | `listwarn` | `plugins/group/hm-group-warn.js` | `plugins/group/ely-listwarn.js` | Reassigned `ely-listwarn.js` to `["warnings","warnlist","listwarn2"]` |
| 9 | `cekwarn` | `plugins/group/hm-group-warn.js` | `plugins/group/ely-listwarn.js` | Removed `cekwarn` from `ely-listwarn.js` |
| 10 | `katabgwindah` | `plugins/image/katabgwindah.js` | `plugins/maker/ely-katabgwindah.js` | Reassigned `ely-katabgwindah.js` to `["katabgwindah2","katawindah2"]` |
| 11 | `katawindah` | `plugins/image/katabgwindah.js` | `plugins/maker/ely-katabgwindah.js` | Reassigned to `katawindah2` in `ely-katabgwindah.js` |
| 12 | `fakebankjago` | `plugins/maker/ely-fakebankjago.js` | `plugins/maker/ely-fakebankjago-maker.js` | Reassigned `ely-fakebankjago-maker.js` to `["fakebankjago2"]` |
| 13 | `swgcall` | `plugins/owner/ely-swgcall-owner.js` | `plugins/owner/ely-swgcall.js` | Reassigned `ely-swgcall.js` to `["swgcall2","jpmswgc"]` |
| 14 | `amfinder` | `plugins/premium/ely-amfinder.js` | `plugins/tools/ely-presetam.js` | Removed `amfinder` from `ely-presetam.js` (retains `presetam`, `findpreset`, `presettiktok`, `cariam`) |
| 15 | `claim` | `plugins/rpg/rpg-reward.js` | `plugins/rpg/ely-rpg-claim.js` | Reassigned `ely-rpg-claim.js` to `["rpgclaim","claim2"]` |
| 16 | `endorse` | `plugins/rpg/rpg-endorse.js` | `plugins/rpg/ely-rpg-endorse.js` | Reassigned `ely-rpg-endorse.js` to `["endorse2","fyp2","verified2"]` |
| 17 | `fyp` | `plugins/rpg/rpg-endorse.js` | `plugins/rpg/ely-rpg-endorse.js` | Reassigned to `fyp2` in `ely-rpg-endorse.js` |
| 18 | `verified` | `plugins/rpg/rpg-endorse.js` | `plugins/rpg/ely-rpg-endorse.js` | Reassigned to `verified2` in `ely-rpg-endorse.js` |
| 19 | `eventshop` | `plugins/rpg/rpg-eventshop.js` | `plugins/rpg/ely-rpg-eventshop.js` | Reassigned `ely-rpg-eventshop.js` to `["eventshop2","eventbuy2"]` |
| 20 | `eventbuy` | `plugins/rpg/rpg-eventshop.js` | `plugins/rpg/ely-rpg-eventshop.js` | Reassigned to `eventbuy2` in `ely-rpg-eventshop.js` |
| 21 | `leaderboard` | `plugins/rpg/rpg-leaderboard.js` | `plugins/rpg/ely-rpg-leaderboard.js` | Reassigned `ely-rpg-leaderboard.js` to `["leaderboard2","lb2"]` |
| 22 | `lb` | `plugins/rpg/rpg-leaderboard.js` | `plugins/rpg/ely-rpg-leaderboard.js`, `plugins/tools/ely-getlinkbio.js` | Reassigned to `lb2` in `ely-rpg-leaderboard.js`; removed `lb` from `ely-getlinkbio.js` |
| 23 | `pasar` | `plugins/rpg/rpg-market.js` | `plugins/rpg/ely-rpg-market.js` | Reassigned `ely-rpg-market.js` to `["market-utama","pasar2","mjual2","mbeli2","mtarik2","mku2"]` |
| 24 | `mjual` | `plugins/rpg/rpg-market.js` | `plugins/rpg/ely-rpg-market.js` | Reassigned to `mjual2` |
| 25 | `mbeli` | `plugins/rpg/rpg-market.js` | `plugins/rpg/ely-rpg-market.js` | Reassigned to `mbeli2` |
| 26 | `mtarik` | `plugins/rpg/rpg-market.js` | `plugins/rpg/ely-rpg-market.js` | Reassigned to `mtarik2` |
| 27 | `mku` | `plugins/rpg/rpg-market.js` | `plugins/rpg/ely-rpg-market.js` | Reassigned to `mku2` |
| 28 | `cariloker` | `plugins/tools/cariloker.js` | `plugins/tools/ely-cariloker.js` | Reassigned `ely-cariloker.js` to `["cariloker2","loker2"]` |
| 29 | `invoice` | `plugins/tools/docgen.js` | `plugins/tools/ely-buatinvoice.js` | Reassigned `ely-buatinvoice.js` to `["buatinvoice","invoice2"]` |
| 30 | `balikkata` | `plugins/tools/ely-balikkata.js` | `plugins/tools/ely-wordreverse.js` | Removed `balikkata` from `ely-wordreverse.js` |
| 31 | `reverseword` | `plugins/tools/ely-reverseword.js` | `plugins/tools/ely-balikkata.js` | Removed `reverseword` from `ely-balikkata.js` |
| 32 | `balikteks` | `plugins/tools/ely-balikteks.js` | `plugins/tools/ely-reversetext.js` | Removed `balikteks` from `ely-reversetext.js` (retains `reversetext`, `rev`) |
| 33 | `kapital` | `plugins/tools/ely-capitalizewords.js` | `plugins/tools/ely-ke-kapital.js` | Removed `kapital` from `ely-ke-kapital.js` |
| 34 | `kabisat` | `plugins/tools/tanggalplus.js` | `plugins/tools/ely-cek-leap-year.js` | Reassigned `ely-cek-leap-year.js` to `["cek-leap-year","leap","kabisat2"]` |
| 35 | `faktorial` | `plugins/tools/mathkit-x.js` | `plugins/tools/ely-faktorial.js`, `plugins/tools/ely-hitung-faktorial.js` | Reassigned `ely-faktorial.js` to `["faktorial2"]`; `ely-hitung-faktorial.js` to `["hitung-faktorial"]` |
| 36 | `fpb` | `plugins/tools/mathkit-x.js` | `plugins/tools/ely-fpb.js` | Reassigned `ely-fpb.js` to `["fpb2"]` |
| 37 | `lowercase` | `plugins/tools/ely-lowercase.js` | `plugins/tools/ely-ke-bawah.js` | Removed `lowercase` from `ely-ke-bawah.js` |
| 38 | `uppercase` | `plugins/tools/ely-uppercase.js` | `plugins/tools/ely-ke-kapital.js` | Removed `uppercase` from `ely-ke-kapital.js` |
| 39 | `kpk` | `plugins/tools/mathkit-x.js` | `plugins/tools/ely-kpk.js` | Reassigned `ely-kpk.js` to `["kpk2"]` |
| 40 | `mocktext` | `plugins/tools/ely-mocktext.js` | `plugins/tools/ely-tekslebay.js` | Removed `mocktext` from `ely-tekslebay.js` |
| 41 | `trim` | `plugins/tools/ely-trim.js` | `plugins/tools/ely-trimtext.js` | Removed `trim` from `ely-trimtext.js` |
| 42 | `untung` | `plugins/tools/finansial.js` | `plugins/tools/ely-untung.js` | Reassigned `ely-untung.js` to `["untung2","hitunguntung"]` |
| 43 | `xtools` | `plugins/tools/ely-xtools.js` | `plugins/tools/ely-xavrels.js` | Removed `xtools` from `ely-xavrels.js` (retains `xavrels`, `xav`) |

### Additional Cleanup
- Removed `plugins/anime/ely-loli.js` (`loli` was on the `PART5_REMOVED` blocklist in `test/phase9-verify.test.js`).

### Remaining Intentional Conflicts
- **None (0)**. All 8,267 unique command triggers across 4,188 active plugin files now map 1-to-1 without collisions.
