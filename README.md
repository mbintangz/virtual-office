# Virtual Office

Dashboard "kantor virtual" tim Dinosaur Rush: tiap agent (Aizen, Rukia, Ichigo, Urahara, Ulqiorra, Inoue) tampil dengan status kerjanya secara realtime.

> Status: repo baru dipisah dari [`dinosaur_rush`](https://github.com/mbintangz/dinosaur_rush). Isi `office/` belum dipindah; rencana migrasi dari Solution Architect (Rukia).

## Branch
- `development`: branch kerja harian (default). Semua perubahan masuk lewat Pull Request, cek `ci-ok` harus ijo.
- `production`: cuma buat rilis, masuk lewat PR dari `development`.

## CI
- `.github/workflows/ci.yml`: jalan di tiap PR ke `development`/`production` dan push ke `development`.
  Kalau ada `package.json`: `npm ci`, lalu `lint`, `typecheck`, `test`, `build` (yang ada saja).
  Job `ci-ok` jadi satu-satunya cek wajib di ruleset.
- Dependabot: update GitHub Actions bulanan ke `development` (npm ditambah setelah migrasi).
