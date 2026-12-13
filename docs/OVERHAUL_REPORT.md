# ABDUL MD — Final Overhaul & Verification Report

**Project:** ABDUL MD (`abdul-md@7.2.1`)  
**Runtime:** Node.js `>=20.19.0` (verified on `v24.22.1`, CommonJS)  
**WhatsApp Engine:** `@whiskeysockets/baileys` (`npm:@itsliaaa/baileys@0.5.6`)  
**Completion Date:** 2026-12-13

---

## 1. Architecture Overview

- **Entrypoints:** `start.js` / `index.js` -> `bot.js` (1,195 lines)
- **Configuration:** `settings.js` (`.env` loader + `global.*` defaults) and `config.js` (strict `OWNER_NUMBER`, `DATA_DIR` / `RAILWAY_VOLUME_MOUNT_PATH` resolution, phone validation, JID helpers)
- **Plugin System:** 4,188 active `.js` plugins across 28 category directories under `plugins/`, loaded in two stages by `bot.js` (`__ported` priority + `override` support) and categorized into 13 menu groups (`lib/menugroups.js`).
- **Web Portal & Admin Panel:** `lib/railway-server.js` + `lib/webadmin.js` + `apihub/`.

---

## 2. Security Improvements

Created centralized **`lib/security.js`** and integrated it across `bot.js`, `lib/webadmin.js`, and `lib/safefetch.js`:
- **Secret Protection (`redactSecrets`):** Redacts `Bearer`/`Basic` tokens, provider API keys (`AIza...`, `sk-...`, `gsk_...`, `ghp_...`, `github_pat_...`, `xox...`), JWTs, URL query secrets, configured environment secrets from `process.env`, and WhatsApp session credential keys (`noiseKey`, `signedIdentityKey`, `signedPreKey`, `advSecretKey`, `signalIdentities`, `encKey`, `macKey`). Integrated into `bot.js` `installLogBuffer()`.
- **URL & IP Validation (`isSafeUrl`, `validateUrl`, `isPrivateIp`):** Enforces `http:`/`https:`, blocks credentials in URLs, blocks `localhost`, `.local`, `.internal`, `.localdomain`, `.lan`, `.home`, `.arpa`, single-label hosts, dangerous non-HTTP ports, and private/reserved IPv4 & IPv6 ranges (`net.BlockList` + IPv6 expansion for 6to4, `::/96`, and `::ffff:x.x.x.x`).
- **Path & Symlink Traversal Protection (`safePath`):** Resolves base directory and deepest existing ancestor via `fs.realpathSync` to block `../`, Windows/Unix mixed separators, null bytes, outside absolute paths, and symlink/junction escapes.
- **Prototype Pollution Protection (`sanitizeObject`):** Recursively strips `__proto__`, `constructor`, and `prototype` keys with depth/cycle protection. Integrated into `lib/webadmin.js` `readJson()`.
- **Bounded Async Security Logging (`logSecurityEvent`, `getSecurityEvents`):** Stores up to 200 redacted events in memory and appends asynchronously to `DATA_DIR/logs/security.log`. Integrated into `lib/webadmin.js` login failure tracking and `lib/safefetch.js` SSRF blocks.

---

## 3. SSRF Protection (`lib/safefetch.js`)

Upgraded `lib/safefetch.js` with full SSRF and DNS rebinding defenses:
1. Validates original URL scheme, port, credentials, and hostname via `security.validateUrl()`.
2. Resolves DNS once per hop via `dns.lookup(host, { all: true })` and rejects if any returned IP is private/reserved (blocks mixed public+private DNS responses).
3. Pins the validated IP into `http.request` / `https.request` via a custom `lookup` callback so the TCP socket connects strictly to the validated IP (prevents DNS rebinding / TOCTOU) while preserving TLS `servername` (SNI) and `rejectUnauthorized: true`.
4. Disables automatic redirects and manually validates every `3xx` redirect destination (up to `maxRedirects = 5`), stripping `Authorization`, `x-api-key`, and `Cookie` headers on cross-origin redirects.
5. Enforces request timeouts (`clampTimeout`) and response size caps (`maxBytes = 25 MB` default, aborting stream on overflow).
6. Restricts internal exceptions strictly to the explicitly configured `ABDUL_API_URL` origin when `ABDUL_API_KEY` is present (or explicit `allowTrustedInternal: true`).

---

## 4. Performance Benchmarks (Measured)

Measured in an isolated `DATA_DIR` on Node.js `v24.22.1` (Windows):
- **Core Module Load Time:** `287.76 ms` total across 10 core modules (`config.js`: `7.40 ms`, `lib/security.js`: `11.23 ms`, `lib/safefetch.js`: `218.65 ms`, `lib/atomic.js`: `3.42 ms`, `lib/jstore.js`: `6.02 ms`, `lib/webadmin.js`: `17.68 ms`, `lib/haimiyamenu.js`: `7.42 ms`, `lib/modernmenu.js`: `13.77 ms`, `lib/menugroups.js`: `0.16 ms`, `lib/merged-dispatch.js`: `1.53 ms`).
- **All Plugins Load (`4,188` files):** `9,179.60 ms` (`4,188 OK`, `0 fail`).
- **Database Write (`atomic.writeJsonSync`, 100x):** `176.49 ms` (`1.76 ms/op`).
- **Database Write (`atomic.writeJsonAsync`, 100x):** `207.05 ms` (`2.07 ms/op`).
- **Database Read (`JSON.parse(readFileSync)`, 500x):** `79.65 ms` (`0.16 ms/op`).
- **Menu Rendering (`haimiyamenu.section` + `modernmenu.buildMainMenuButtons`, 1000x):** `316.15 ms` (`0.32 ms/op`).
- **Concurrent Command Handling (50 concurrent invocations):** `3.37 ms`.
- **Memory Usage (after loading all 4,188 plugins):** `RSS: 326.55 MB`, `Heap Total: 244.75 MB`, `Heap Used: 156.20 MB`, `External: 11.93 MB`.

---

## 5. Database & Backup Architecture

- `lib/atomic.js` writes via temporary `.tmp` files and atomic `rename` under `DATA_DIR/database` (or `RAILWAY_VOLUME_MOUNT_PATH/database`).
- `lib/jstore.js` provides in-memory caching, 2-second debounced async saves, and synchronous exit flush.
- `lib/backup.js` maintains rotating local backups (`Abdul_MD_Backup_*.json`, max 10) in `database/backups/` with `validateBackupBundle()` and `restoreBackupBundle()` verified in `test/security-overhaul.test.js`.

---

## 6. WhatsApp Engine

- Uses `@whiskeysockets/baileys` (`npm:@itsliaaa/baileys@0.5.6`) with `useMultiFileAuthState` and `makeCacheableSignalKeyStore`.
- Supports both pairing code (`lib/paircode.js`) and QR pairing (`qrcode` / `qrcode-terminal`) via CLI and Web Portal.
- Handles `401` / `loggedOut` session cleanup and `515` / `restartRequired` credential flushing before reconnect.

---

## 7. Plugin Audit & Duplicate Command Resolution

- **Active Plugins:** 4,188 `.js` files across 28 categories; `scripts/check-plugins.js` reports `4188/4188 OK`, `0` missing modules, `0` errors.
- **Duplicate Aliases:** All **43** duplicate command triggers were resolved by preserving both plugins and assigning unique non-colliding aliases to secondary plugins; `plugins/anime/ely-loli.js` (`PART5_REMOVED`) was removed. See [`docs/DUPLICATE_COMMAND_AUDIT.md`](DUPLICATE_COMMAND_AUDIT.md).

---

## 8. Branding Audit

- Updated 726+ files in `plugins/` and `lib/elysia/` to replace user-facing Elysia strings (card titles, game headers, RPG titles, sticker pack names, plugin descriptions, and `User-Agent`) with **Abdul MD** / **ABDUL MD**, while preserving internal technical identifiers, data paths (`database/elysia`), and attribution comments. See [`docs/BRANDING_AUDIT.md`](BRANDING_AUDIT.md).

---

## 9. Dashboard Improvements

- `lib/webadmin.js` enforces strong password policy, 5-fail/15m IP lockout, `abdul_admin_sid` HttpOnly cookie sessions, CSRF protection, password re-prompt on `/admin/api/env/set`, prototype-pollution sanitization via `security.sanitizeObject()`, and security event logging on failed login attempts.

---

## 10. Test Results

All **13** test suites in `npm test` and `scripts/check-plugins.js` passed (`PASS`). Live WhatsApp connection and external third-party APIs were `NOT RUN` (require live credentials/sessions). See [`docs/FINAL_TEST_REPORT.md`](FINAL_TEST_REPORT.md).

---

## 11. Known Limitations

- Live WhatsApp pairing, message delivery, and third-party scraper/AI commands require valid runtime credentials (`OWNER_NUMBER`, `GEMINI_API_KEY` / `GROQ_API_KEY` / `OPENROUTER_API_KEY`, `ABDUL_API_URL`, etc.) and external network access.
- `test/security-overhaul.test.js` uses mock HTTP/HTTPS and mock DNS lookup functions to deterministically test DNS rebinding and redirect SSRF without external network dependencies.

---

## 12. Deployment & Installation Instructions

1. Extract `ABDUL-MD-FINAL.zip` and enter the project directory.
2. Ensure **Node.js `>=20.19.0`** is installed.
3. Install dependencies: `npm install`
4. Copy `.env.example` to `.env` and set at minimum:
   - `OWNER_NUMBER` (country code + digits, no `+`, e.g. `923XXXXXXXXX`)
   - `OWNER_MENU_PASSWORD` (10+ chars with upper, lower, number/symbol)
   - `DATA_DIR` (persistent volume path, e.g. `/data` on Railway)
5. Run verification: `npm test`
6. Start bot: `npm start` (or `node start.js`)

---

## 13. Backup & Rollback Instructions

- **Automated Backups:** `lib/backup.js` writes rotating JSON snapshots to `DATA_DIR/database/backups/Abdul_MD_Backup_YYYY-MM-DD-HH-MM.json` every 6 hours (retaining the latest 10).
- **Manual Backup:** Copy `DATA_DIR/database/` and `DATA_DIR/session/` (keep `session/` strictly private).
- **Rollback / Restore:** Use `lib/backup.js` `restoreBackupBundle(bundle)` or restore the backed-up JSON files into `DATA_DIR/database/` while the bot process is stopped, then restart `npm start`.

---

## 14. Key Environment Variables

See `.env.example` for the complete list. Essential variables:
- `OWNER_NUMBER` — Primary owner WhatsApp number (required)
- `OWNER_MENU_PASSWORD` — Admin dashboard password (10+ chars)
- `DATA_DIR` / `RAILWAY_VOLUME_MOUNT_PATH` — Persistent storage root for `database/` and `session/`
- `PORT` / `SERVER_PORT` — Web portal & admin server port (default `3000`)
- `PREFIX` — Bot command prefix (default `.`)
- `ABDUL_API_URL` / `ABDUL_API_KEY` — Optional trusted internal/external API endpoint & key
- `GEMINI_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY` — AI provider keys
