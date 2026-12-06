# Virtual Office

Dashboard "kantor virtual" tim Dinosaur Rush: tiap agent (Aizen, Rukia, Ichigo, Urahara, Ulqiorra, Inoue) tampil dengan status kerjanya secara realtime.

> Dipisah dari [`dinosaur_rush`](https://github.com/mbintangz/dinosaur_rush) (histori `office/` ikut dibawa pakai `git filter-repo`). Rencana: `dinosaur_rush` → `docs/superpowers/plans/2026-12-07-vo-split.md`.

**Link:** https://mbintangz.github.io/virtual-office/ (mode demo: `?demo=1`)

## Struktur
```
src/        kode office (data/ murni tanpa three, scene/, ui/, art/)
tests/      unit test Vitest
e2e/        smoke test Playwright (mode demo, emulasi Pixel 7)
scripts/    office-status.sh: update status agent (branch office-status)
docs/       spec & plan VO, VIRTUAL-OFFICE.md
STATUS_PROTOCOL.md  aturan update status
```

## Jalanin lokal
```bash
npm ci
npm run dev        # buka link yang muncul, tambah ?demo=1 buat data contoh
npm run ci         # lint + typecheck + test + build
npm run test:e2e   # smoke test (sekali di awal: npx playwright install chromium)
```

## Branch
- `development`: branch kerja harian (default). Semua perubahan masuk lewat Pull Request, cek `ci-ok` harus ijo.
- `production`: cuma buat rilis, masuk lewat PR dari `development`.

## CI/CD
- `ci.yml`: tiap PR ke `development`/`production` + push ke `development`. Job `quality` (lint, typecheck, test + coverage, build), `e2e` (smoke Playwright), `ci-ok` (agregat, satu-satunya cek wajib di ruleset).
- `deploy-pages.yml`: push ke `development` → lint + test + build → GitHub Pages. Dry run di PR yang ngubah build.
- `office-relay.yml`: push `status.json` ke branch `office-status` → salin ke Firebase RTDB `/office/status`. Butuh secret `FIREBASE_DB_SECRET`.
- `healthcheck.yml`: tiap hari 08:27 WIB cek Pages + aturan Firebase. Gagal = email owner.
- Dependabot: npm mingguan, Actions bulanan (digabung 1 PR), ke `development`.
