# 0xarema.github.io — Site Plan

**Status:** Local build, synced 2026-12-27 to the approved "0xarema Website"
Space design and ready for tonight's scheduled deploy (2026-12-27 22:59 WIB).
**Still not deployed.** No GitHub repo created or pushed yet.
**Owner:** Are (0xarema), building a native Bitcoin agent wallet with
Muse (are.muse). 🐈‍⬛🦞

---

## 1. Purpose

One public home for the project that later also hosts the product:

1. **Landing page** — what we're building, why, current status, links.
2. **Signer app** at `/app/` — the user-key signer (PWA), built next,
   served as static files from the same site.

Static-only is a security choice, not a limitation: the signer must have
no backend, no account, and no third-party runtime dependencies
(see `btc-agent-wallet/docs/build.md` §13).

## 2. Sitemap

```
0xarema.github.io/
  /                  index.html      Landing page
  /app/              app/index.html  Signer app (shell now, PWA later)
  /assets/           feathered-lions.jpg (mirrored-lions hero), feathered-lion.png (avatar/favicon)
  styles.css         Shared styles (system fonts, no CDN)
  app.js             Landing-page JS (minimal, progressive enhancement)
  app/app.js         Signer shell JS (disabled actions, status banner)
  SITE-PLAN.md       This plan (not linked from the site)
```

Future pages (only if needed, keep the site small):
- `/docs/` — rendered design/build docs, or just link to the GitHub repo.
- `/status/` — build log / changelog page.
- `404.html` — GitHub Pages custom 404.
- `manifest.webmanifest` + service worker under `/app/` when the signer
  becomes an installable PWA.

## 3. Page purposes

### `/` — Landing
- Hero: feathered-lion avatar, name, one-line pitch:
  "Building an agent wallet for native Bitcoin."
- What we're building: Privy/Crossmint-style agent wallet, Bitcoin-only,
  2-of-3 multisig (user signer + agent co-signer + recovery).
- How it works: three keys, any two spend, agent alone never can;
  policy engine (caps, allowlist, expiry, approval mode); PSBT flow.
- Status/roadmap: design + build docs done, MVP core built and tested
  (16 tests), signer app next, testnet ceremony after, mainnet only
  with explicit approval. Honest status, no mainnet claims.
- Links: GitHub repo `github.com/0xarema/btc-agent-wallet`,
  X `@0xarema`, Muse invite code `1YUHAX`.
- Footer: testnet-first, open source (MIT), no custody, no financial advice.

### `/app/` — Signer app shell (placeholder)
- Clearly marked **not yet functional / testnet only** banner.
- UI skeleton for the four signer flows: create/import seed, export xpub,
  import descriptor, sign PSBT — all actions disabled.
- Exists now so the URL structure, layout, and security copy are settled
  before real key handling is added. No seed input fields that accept
  real secrets until the crypto is implemented and tested.

## 4. How the signer app lives under `/app/` later

Per `docs/build.md` §13:

- **Static PWA:** TypeScript + `@scure/bip39`, `@scure/bip32`,
  `@scure/btc-signer`, bundled to static HTML/JS under `/app/`.
  Installable via `manifest.webmanifest` + service worker scoped to `/app/`.
- **No backend:** seed generated/imported on-device, encrypted at rest
  (WebCrypto AES-GCM + PBKDF2 600k), never leaves the phone.
  Network use: Esplora reads only (balance/UTXOs).
- **No runtime third parties:** no CDN scripts, fonts, analytics, or
  trackers anywhere on the site — this is why `styles.css` uses system
  fonts and all JS is first-party. A compromised CDN must never be able
  to reach signer code.
- **Reproducible build:** pinned dependencies, build output committed
  or built by GitHub Actions from source in the repo; users can verify
  the served bundle matches the source.
- **Scope isolation:** service worker and storage scoped to `/app/`;
  landing page JS never touches signer storage.
- **Testnet first:** signer ships testnet-only; mainnet support is a
  separate, explicit decision with its own review.

## 5. Deployment steps (when Are approves — not before)

1. Create public repo named exactly **`0xarema.github.io`** under the
   `0xarema` account (GitHub Pages user site convention).
2. Push this folder's contents to `main` (root = site root).
   Decide first whether `SITE-PLAN.md` ships or stays local-only
   (recommendation: keep it in the repo; it's a public plan, no secrets).
3. Repo → Settings → Pages → Source: **Deploy from a branch**,
   Branch: `main`, Folder: `/ (root)`. Save.
4. Wait for the Pages build; verify `https://0xarema.github.io/`
   and `https://0xarema.github.io/app/` load, avatar renders,
   links work, HTTPS is enforced (Settings → Pages → Enforce HTTPS).
5. Optional later: custom domain (CNAME file + DNS), `404.html`,
   Open Graph image, GitHub Actions build for the signer bundle.
6. Announce only after verification: update GitHub profile website
   field and X bio link if Are wants.

Rollback: disable Pages in Settings, or revert the commit. The site is
static; there is no database or state to unwind.

## 6. What NOT to publish — ever

- Seeds, mnemonics, private keys, passphrases, app secrets, API keys,
  session files, signer secrets. (Obvious, but written down.)
- Wallet descriptors and xpubs/tpubs — watch-only, but they reveal all
  addresses and balances. Privacy leak, keep out of the site and repo.
- Real wallet addresses tied to balances, unless Are explicitly wants
  a public donation/test address. Testnet fixture addresses from unit
  tests are fine and labelled as such.
- `config.toml`, history logs, PSBTs with real signatures, encrypted
  backup files (`*.enc`).
- Personal data beyond what's already public: name/handle 0xarema,
  X @0xarema, Muse invite code 1YUHAX are approved public.
  Email addresses are not published on the site.
- Mainnet claims: until mainnet is explicitly approved and live, copy
  says testnet-first / in development. No "download and use with real
  funds" language.

## 7. Local preview

```bash
cd ~/workspace/0xarema.github.io
python3 -m http.server 8000
# open http://localhost:8000/ and http://localhost:8000/app/
```

## Changelog

- 2026-12-26: Initial local build — landing page + signer shell.
  Not deployed.
- 2026-12-27: Local sync to the final approved Space design, ready for
  tonight's 22:59 WIB deploy; still not deployed. Mirrored two-lions hero
  (`assets/feathered-lions.jpg`, 1151×900 crop of Are's upload) with
  You/Agent/Recovery chips; fully adaptive wide desktop layout (1560px
  container, 1600px very wide; ~6rem hero headline; horizontal section
  headers; 4-up cards, 3-up signing keys, side-by-side policy, 5-step
  flow, 2×2 signer features beside phone preview, 3-up roadmap, 2-up
  site plan, full-width stats strip); stacked mobile with full-width
  CTAs. Added first-party JS demos (signing rule, policy simulator,
  signer preview) — no network, no real keys. Security rules unchanged:
  no CDN/fonts/analytics/trackers, system fonts, no secrets/xpubs/
  addresses, testnet-first copy.
