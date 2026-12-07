# Panduan Pengerjaan Tugas 12 – PaaS (Vercel)

## Ringkasan: apa yang sudah dikerjakan & apa yang harus kamu kerjakan

| No | Soal | Poin | Status | Yang harus kamu lakukan |
|----|------|------|--------|-------------------------|
| – | Cover & tabel pernyataan | – | ❌ Belum | Isi nomor kelompok, kelas, dosen, prodi, lalu tabel Nama/NIM/Kontribusi/Tanda Tangan |
| 1 | Deploy di Vercel + screenshot tab Deployments | 5 | ⚠️ Teks jawaban sudah ada | Deploy ke Vercel, lalu tempel screenshot tab **Deployments** |
| 2 | Deploy front-end + halaman profil anggota | 40 | ⚠️ Aplikasi & deskripsi sudah dibuat | Isi data anggota, deploy, ganti link, tempel screenshot bukti |
| 3 | Tabel jargon Vercel | 5 | ✅ Selesai | Cukup baca & pahami |
| 4 | Pentingnya info Tabel 1 + 2 masalah tanpa firewall | 15 | ✅ Selesai | Pahami, karena ini *homework* |
| 5 | PaaS vs IaaS (P1, P2, P3) | 35 | ✅ Selesai | **Pelajari baik-baik**, soal ini dikerjakan *onsite* (di kelas) |

File yang sudah disiapkan:

- `dokumen/Tugas-12_PaaS_Jawaban.docx` → lembar soal yang sudah berisi jawaban. Bagian yang **di-highlight kuning** adalah tempat yang harus kamu ganti/isi sendiri (screenshot & link).
- Seluruh folder repository ini → kode aplikasi web (React + Vite) yang siap di-deploy ke Vercel. Sudah ada halaman **Profil Tim** (`/tim`).

---

## Langkah 1 – Isi data kelompok di kode aplikasi

Kamu tidak perlu paham React. Cukup ubah 2 file ini (bisa langsung edit di website GitHub: buka file → klik ikon pensil ✏️ → *Commit changes*):

1. **`src/data/info.js`** → ganti `Kelompok XX`, `IF-XX-XX`, dan kalau mau, nama aplikasi (`CloudTask`).
2. **`src/data/anggota.js`** → ganti nama, NIM, peran, bio, keahlian, link GitHub, dan email setiap anggota. Tambah/hapus blok `{ ... },` sesuai jumlah anggota.
3. (Opsional) **Foto anggota**: upload foto ke folder `public/foto/` (misal `budi.jpg`), lalu isi `foto: '/foto/budi.jpg'`. Kalau dikosongkan, yang tampil adalah inisial nama.

> Kalau kelompokmu **sudah punya aplikasi sendiri** dari tugas sebelumnya, pakai aplikasi itu saja dan cukup tambahkan 1 halaman profil anggota. Soal meminta "front-end dari aplikasi yang telah dibentuk". Aplikasi *CloudTask* di repo ini bisa dipakai kalau belum punya. Kalau pakai aplikasimu sendiri, sesuaikan deskripsi aplikasi di jawaban soal 2 pada file Word.

### (Opsional) Menjalankan di laptop sendiri dulu
Butuh Node.js (versi 18 ke atas). Di folder project jalankan:

```bash
npm install
```

```bash
npm run dev
```

Lalu buka `http://localhost:5173` di browser.

---

## Langkah 2 – Deploy ke Vercel

1. Buka **https://vercel.com** → **Sign Up** → pilih **Continue with GitHub** (paket **Hobby**, gratis).
2. Di dashboard klik **Add New… → Project**.
3. Pada daftar repository, pilih repo **Tugas-Cloud-12** → klik **Import**. (Kalau repo tidak muncul, klik *Adjust GitHub App Permissions* dan beri akses ke repo tersebut.)
4. Vercel otomatis mendeteksi **Framework Preset: Vite**. Biarkan default:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Root Directory: `./`
5. Klik **Deploy**, tunggu ±1 menit sampai muncul tulisan *Congratulations!*.
6. Klik **Continue to Dashboard**. Domain aplikasi terlihat di bagian **Domains**, misalnya `tugas-cloud-12.vercel.app`.

> **PENTING – lakukan ini dulu sebelum import ke Vercel:** saat ini kode ada di branch `claude/beautiful-tesla-ninu5e`, sedangkan branch `main` belum ada. Buat `main` dari branch itu: di GitHub buka repo → klik dropdown branch (kiri atas daftar file) → pilih `claude/beautiful-tesla-ninu5e` → klik **View all branches** → **New branch** → nama `main`, source `claude/beautiful-tesla-ninu5e` → **Create**. Setelah itu Vercel akan men-deploy `main` sebagai **Production**. Edit data anggota juga dilakukan di branch `main`.

Setiap kali kamu mengubah file di GitHub (misalnya data anggota), Vercel otomatis build & deploy ulang.

---

## Langkah 3 – Ambil screenshot (bukti)

Ambil screenshot berikut lalu tempel di file Word, menggantikan teks kuning:

| Untuk soal | Screenshot | Cara |
|-----------|-----------|------|
| 1 | Tab **Deployments** | Dashboard project → tab **Deployments**. Pastikan status **Ready** (hijau), branch, dan waktu deploy terlihat |
| 2 | Halaman **Beranda** | Buka domain `.vercel.app` di browser. **Address bar harus terlihat** (bukti domain) |
| 2 | Halaman **Profil Tim** | Klik menu *Profil Tim* (`/tim`), pastikan semua anggota terlihat |
| 2 | Halaman **Aplikasi** | Klik menu *Aplikasi*, coba tambah 1 tugas biar terlihat berfungsi |
| 2 | Tab **Domains** / Overview project | Dashboard project → Settings → **Domains** |
| 2 (opsional) | Dibuka dari HP | Bukti bisa diakses dari perangkat lain |

Lalu di Word:
- Ganti `https://NAMA-PROJECT.vercel.app` dengan link asli.
- Hapus semua teks yang masih berwarna kuning.

Tips: untuk mengerjakan soal 3 lebih paham, buka juga tab **Logs** (Runtime logs), **Observability**, **Analytics**, **Firewall**, dan **Settings → Environment Variables** di dashboard Vercel. Untuk tab Analytics, klik **Enable** dulu (gratis) supaya datanya muncul.

---

## Langkah 4 – Lengkapi cover & tabel pernyataan

- Cover: ganti `Kelompok: xxx`, `KELAS IF-XX-XX`, `Dosen: XXX`, `PROGRAM STUDI XXX`.
- Tabel pernyataan: isi Nama, NIM, Kontribusi tugas (contoh: "Deploy Vercel & screenshot", "Membuat halaman profil", "Mengerjakan soal 3–4", "Mengerjakan soal 5"), dan tanda tangan.
- **Ingat ketentuan:** anggota yang tidak ikut mengerjakan tidak ditulis di tabel.

---

## Langkah 5 – Buat file .zip & upload ke LMS

Soal meminta **kode yang di-deploy dilampirkan dalam file .zip**.

1. Di GitHub buka repository → tombol hijau **Code → Download ZIP** (otomatis tanpa `node_modules`, jadi ukurannya kecil).
2. Buat 1 folder, misalnya `Tugas12_KelompokXX`, isinya:
   - `Tugas-12_PaaS_Jawaban.docx` (atau PDF-nya, sesuai permintaan dosen)
   - ZIP kode dari GitHub
3. Compress folder tersebut jadi `.zip`, lalu **satu orang perwakilan** upload ke LMS.

---

## Persiapan soal 5 (onsite)

Soal 5 dikerjakan **di kelas**, jadi jangan hanya disalin. Inti yang perlu kamu ingat:

- **P1 – Kenapa PaaS ada?** Supaya developer fokus ke kode; urusan server, OS, runtime, scaling, patch, SSL, dan CI/CD diurus penyedia. Hasilnya lebih cepat online, lebih murah, dan butuh lebih sedikit tenaga DevOps.
- **P2 – Kenapa tidak IaaS saja?** Kebutuhan customer berbeda-beda (shared responsibility model). Kalau cuma ada IaaS, semua orang harus mengurus VM sendiri, padahal itu rumit, mahal, dan rawan salah konfigurasi. PaaS melayani segmen yang lebih luas, dan bagi penyedia lebih efisien (multi-tenancy).
- **P3 – Kenapa customer pilih IaaS?** (1) Kontrol penuh & fleksibel (OS, runtime, GPU); (2) Aplikasi khusus/legacy (lift-and-shift, long-running, non-HTTP); (3) Keamanan & compliance; (4) Menghindari vendor lock-in; (5) Lebih hemat di skala besar.

Analogi biar gampang ingat: **IaaS = sewa rumah kosong** (furnitur & perawatan diurus sendiri), **PaaS = sewa kos full furnished** (tinggal bawa barang/kode), **SaaS = tinggal di hotel** (semua sudah diurus).

---

## Checklist akhir

- [ ] Data kelompok & anggota sudah diganti di `src/data/`
- [ ] Aplikasi sudah live di `*.vercel.app` dan halaman `/tim` bisa dibuka
- [ ] Screenshot soal 1 & 2 sudah ditempel, teks kuning sudah dihapus
- [ ] Link live di soal 2 sudah diganti
- [ ] Cover & tabel pernyataan sudah diisi
- [ ] File .zip berisi jawaban + kode sudah di-upload ke LMS oleh 1 perwakilan
- [ ] Semua anggota sudah membaca & paham jawaban soal 3–5
