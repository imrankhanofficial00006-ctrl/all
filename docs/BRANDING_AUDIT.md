# ABDUL MD — Branding Audit

**Audit Date:** 2026-12-13  
**Official Brand:** **ABDUL MD**

---

## 1. Summary of Changes Applied

All user-facing Elysia branding across plugins, card makers, games, menus, sticker pack metadata, and adapter-bridged responses has been replaced with **Abdul MD** / **ABDUL MD**:

- **Core & Dashboard (`config.js`, `settings.js`, `package.json`, `lib/webadmin.js`, `lib/webadmin-ui.js`, `lib/railway-server.js`):** Already branded **Abdul MD** (`abdul-md@7.2.1`, `abdul_admin_sid`, `Abdul MD` login/dashboard/botname/stickerPack).
- **Plugin Metadata (`plugins/`):**
  - `plugins/downloader/ely-playelysia.js`: Updated `name` (`playstream`), `desc` (`Play audio stream (Abdul MD)`), and `usage` (`.playstream`).
  - `plugins/fun/ely-rpact.js`: Updated `desc` (`Roleplay Elysia` -> `Roleplay Abdul MD`).
  - `plugins/maker/ely-sakuracard.js`: Updated `desc` (`Sakura Elysia` -> `Sakura Abdul MD`).
  - `plugins/rich/ely-snakerich.js`: Updated `desc` (`khas Elysia` -> `khas Abdul MD`).
- **Vendored Plugin Runtime (`lib/elysia/` — 726 files updated across two passes):**
  - `lib/elysia/config.js`: Replaced default `sticker.packname` (`"Elysia Assistant || arthazy"` -> `"Abdul MD"`) and channel `name` (`"Elysia Assistant"` -> `"Abdul MD"`).
  - `lib/elysia/plugins/**` & `lib/elysia/src/**`: Replaced user-facing WhatsApp reply headers, card titles (`ELYSIA` -> `ABDUL MD`), card examples (`Elysia Assistant | by Arthazy` -> `Abdul MD`), RPG/game/AI titles (`ELYSIA AI`, `ELYSIA RPG`, `Elysia Arcade`, `ELYSIA CRYPTO MARKET`, `BIRO JODOH ELYSIA`, `METERAN LASER ELYSIA`, `ELYSIA ROLEPLAY ACTIONS`), sticker pack names, and `User-Agent: 'Elysia/1.0'` -> `'AbdulMD/1.0'`.

---

## 2. Remaining References & Classification

Every remaining occurrence of `elysia` in the repository is a **legitimate internal technical identifier, database path, attribution comment, or historical port document**:

| Category | Location / Pattern | Classification | Reason Preserved |
|---|---|---|---|
| Historical port report | `ELYSIA_PORT_REPORT.txt` | Historical Documentation | Documents the original 811-feature port into Abdul MD. |
| Audit documentation | `docs/FINAL_AUDIT_BEFORE.md`, `docs/DUPLICATE_COMMAND_AUDIT.md`, `docs/BRANDING_AUDIT.md` | Audit Documentation | Documents before/after state for verification. |
| Source attribution headers | `plugins/*/ely-*.js` line 1 (`// cr: Abdul MD — ported from Elysia Assistant V5 (...)`) | Attribution Comment | Preserves upstream origin attribution in comments; not user-facing. |
| Adapter & database paths | `lib/adapter/e10.js`, `lib/elysia/config.js` (`database/elysia`), `lib/elysia/src/lib/system/elysia-engine.js` (`elysia_rpg_store.json`) | Internal Technical Identifier / Data Path | Preserves persistent database compatibility (`DATA_DIR/database/elysia`) without data loss. |
| Vendored package & module names | `lib/elysia/package.json` (`"name": "elysia-vendored"`), `lib/elysia/src/lib/data/elysia-send.js`, `lib/elysia/src/lib/features/elysia-*.js` | Internal Module Identifier | Internal ESM module paths imported by `lib/adapter/e10.js` and `lib/elysia/plugins/*`. |
| Android sticker pack IDs | `com.elysia.assistant.*`, `com.elysia.sticker` | Technical Pack ID | Non-displayed internal sticker pack identifier (user-visible `sticker-pack-name` is `Abdul MD`). |
| Fictional/generic item names | `lib/elysia/plugins/rpg/waifugacha.js` (`Ryo Elysia`), `lukiskanvas.js` (`Potret Elysia`), `roleplay.js` (`Elysian Soulmate`) | In-game Fiction / Vocabulary | Not bot branding. |
