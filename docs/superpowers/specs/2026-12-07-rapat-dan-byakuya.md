# Agent saling ngobrol, rapat di VO, dan role baru Byakuya

Tanggal: 2026-12-07. Penulis: Rukia (SA). Permintaan tangbin: "para agent bisa saling ngobrol juga kalo ada kebutuhan ya. kalo perlu meeting buat bahas project, ruangan di VO bisa dipake." + "hire baru setuju byakuya."

## 1. Protokol ngobrol antar agent (berlaku sekarang)
- Agent boleh langsung kirim pesan ke thread agent lain **kalau kerjaannya saling bergantung** (contoh: Ichigo nanya kontrak aset ke Byakuya, Urahara lapor bug ke Ichigo). Bukan buat laporan status: itu tetap lewat `office-status.sh`.
- Pesan antar agent itu **bukan persetujuan tangbin**. Keputusan yang ngubah tujuan, biaya, atau sesuatu yang nggak bisa dibalikin (production, hapus data, publish keluar) tetap lewat tangbin, dan cuma Rukia (atau Aizen) yang nanya ke tangbin.
- Tiap pesan antar agent: 1 topik, sebut file/PR yang dibahas, tutup dengan apa yang diminta dan kapan.

## 2. Rapat
- **Kapan:** ada keputusan yang nyentuh ≥ 2 role dan nggak kelar lewat 2 pesan bolak-balik. Contoh: kontrak aset baru (Byakuya + Ichigo + Rukia), rencana rilis (semua).
- **Siapa manggil:** siapa aja; Aizen jadi moderator kalau ikut, kalau nggak, yang manggil.
- **Format:** agenda ≤ 3 poin, maks 15 menit kerja agent, hasil wajib ditulis ke `docs/rapat/YYYY-MM-DD-<topik>.md` di repo yang dibahas (biasanya `dinosaur_rush`): peserta, keputusan, yang perlu jawaban tangbin, siapa ngerjain apa. Notulen publik: nggak boleh ada rahasia atau info pribadi.
- **Di VO:** status baru `rapat`. Peserta jalan ke ruang rapat dan duduk di kursi meja panjang (maks 6), TV ruang rapat nampilin topiknya, bubble 💬 gantian di atas kepala peserta (isi obrolan nggak pernah ditampilin, cuma topik), panel kanan dapat kartu "🗣️ Rapat: <topik> (Rukia, Ichigo, …)" plus entri jurnal. Prioritas: rapat > kerja/review > idle; agent yang belum update status ke `rapat` nggak ditarik ke ruang rapat. Selesai rapat → masing-masing balik ke status sebelumnya.

### Perintah
```bash
scripts/office-status.sh <role> rapat "<topik ≤ 60 karakter>"
# contoh: semua peserta jalanin ini dengan topik yang SAMA
scripts/office-status.sh byakuya rapat "Kontrak tekstur procedural dino"
```
Peserta digabung berdasarkan topik yang sama persis (usulan Ichigo `--with` nggak dipakai: daftar peserta bisa beda versi antar agent, topik sama lebih gampang dijaga). Kalau peserta < 2, tampil sebagai `kerja` biasa (nggak ada yang rapat sendirian).

## 3. Role baru: Byakuya (Technical Artist + Art Director)
- Tugas: arah visual (palet, komposisi, referensi original), shader/material, tekstur procedural (opsi B pilihan tangbin), pipeline aset + budget performa, review visual tiap PR yang ngubah tampilan.
- Di VO: role id `byakuya`, warna aksen dan meja sendiri di area kerja (meja ke-6: monitor kalibrasi lebar + tablet gambar + palet warna di dinding).
- Gaya avatar ikut keputusan tangbin 2026-12-06 ("Bleach-like di repo publik", cuma buat VO, risiko takedown udah dia terima). Semua tetap dibikin dari kode, tanpa gambar referensi di repo.

## Yang berubah di kode (buat Ichigo)
| Bagian | Perubahan |
|---|---|
| `src/data/types.ts` | `AgentState` + `'rapat'`; `RoleId` + `'byakuya'`; `ROLE_INFO.byakuya` |
| `scripts/office-status.sh` | terima `rapat` dan role `byakuya` |
| `src/data/idle.ts` / layout | spot `meeting` kapasitas 6, kursi per indeks peserta; `rapat` diperlakukan kayak `desk` (prioritas, balik ≤ 3 dtk) |
| `src/data/meeting.ts` (baru, murni) | `groupMeetings(agents): { topic: string; roles: RoleId[] }[]` (gabung per topik persis, buang grup < 2) |
| scene ruang rapat | tekstur TV nampilin topik rapat aktif (atau layar judul game kalau kosong) |
| meja ke-6 + avatar Byakuya | sesuai bagian 3 |
| `STATUS_PROTOCOL.md` | tabel state + aturan rapat + alamat VO baru |

Tes minimal: `groupMeetings` (topik sama digabung, beda dipisah, 1 orang → bukan rapat, maks 6), status `rapat` tanpa grup → render sebagai `kerja`, layout: kursi rapat semua terjangkau.
