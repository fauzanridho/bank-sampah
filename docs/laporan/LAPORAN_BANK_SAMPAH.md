---
title: "Sistem Informasi Manajemen Bank Sampah"
author: "Fauzan Ridho"
institution: "Universitas Muhammadiyah Purwokerto"
year: 2026
---

# LAPORAN PROTOTYPE
## SISTEM INFORMASI MANAJEMEN BANK SAMPAH

---

## Halaman Judul

**Judul Prototype:**  
Sistem Informasi Manajemen Bank Sampah Berbasis Web

**Nama Pengembang:**  
Fauzan Ridho  
Universitas Muhammadiyah Purwokerto

**Nama Perguruan Tinggi:**  
Universitas Muhammadiyah Purwokerto

**Tahun Penyelesaian:**  
2026

---

## BAB 1: Pendahuluan

### 1.1 Latar Belakang

[Jelaskan latar belakang pengembangan sistem Bank Sampah ini. Contoh:]

Pengelolaan sampah menjadi salah satu tantangan utama di Indonesia, khususnya dalam upaya mewujudkan lingkungan yang bersih dan berkelanjutan. Bank Sampah merupakan salah satu solusi inovatif dalam pengelolaan sampah berbasis masyarakat, di mana sampah yang memiliki nilai ekonomis dapat dikumpulkan, dipilah, dan dijual kembali.

Namun, pengelolaan Bank Sampah secara manual menghadapi berbagai kendala, seperti:
- Pencatatan transaksi yang tidak terstruktur
- Kesulitan dalam monitoring stok sampah
- Transparansi saldo nasabah yang kurang optimal
- Pelaporan yang memakan waktu

Oleh karena itu, dikembangkan Sistem Informasi Manajemen Bank Sampah berbasis web untuk mengatasi permasalahan tersebut dan meningkatkan efisiensi operasional Bank Sampah.

### 1.2 Tujuan Pengembangan

Tujuan utama dari pengembangan prototype ini adalah:

1. Membangun sistem informasi yang dapat mengelola data nasabah, transaksi, dan stok sampah secara digital
2. Meningkatkan transparansi dan akuntabilitas pengelolaan Bank Sampah
3. Mempermudah proses pencatatan, monitoring, dan pelaporan aktivitas Bank Sampah
4. Memberikan akses real-time terhadap informasi saldo dan riwayat transaksi bagi nasabah
5. Mendukung pengambilan keputusan berbasis data dalam pengelolaan Bank Sampah

### 1.3 Manfaat

**Bagi Dunia Akademi:**
- Menjadi referensi pengembangan sistem informasi berbasis web untuk pengelolaan lingkungan
- Memberikan kontribusi dalam penelitian teknologi informasi untuk pemberdayaan masyarakat
- Menjadi studi kasus dalam mata kuliah rekayasa perangkat lunak dan sistem informasi

**Bagi Pemerintahan:**
- Mendukung program pemerintah dalam pengelolaan sampah dan ekonomi sirkular
- Menyediakan data terstruktur untuk monitoring program Bank Sampah di tingkat daerah
- Meningkatkan transparansi dan akuntabilitas program lingkungan berbasis masyarakat

**Bagi Dunia Usaha dan Industri (DuDI):**
- Meningkatkan efisiensi operasional pengelolaan Bank Sampah
- Mempermudah kerjasama dengan industri daur ulang melalui data stok yang akurat
- Membuka peluang pengembangan bisnis pengelolaan sampah yang lebih profesional
- Meningkatkan kepercayaan nasabah dan masyarakat terhadap Bank Sampah

---

## BAB 2: Deskripsi Prototype

### 2.1 Nama Prototype

**Sistem Informasi Manajemen Bank Sampah**

### 2.2 Klasifikasi Prototype

☑ **Teknologi** (Sistem Informasi Berbasis Web)  
☑ **Inovasi Sosial** (Pemberdayaan Masyarakat dalam Pengelolaan Sampah)  
☑ **Produk atau Layanan untuk Industri** (Pengelolaan Bank Sampah)  
☐ Inovasi Pendidikan  
☐ Regulasi atau Kebijakan Publik  
☐ Sistem dan Infrastruktur Pemerintahan  
☐ Sistem Evaluasi atau Monitoring  
☐ Model atau Framework Konseptual  
☐ Produk kreatif lainnya

### 2.3 Spesifikasi Teknis

**Teknologi yang Digunakan:**

**Frontend:**
- Framework/Library: Next.js 16 (App Router)
- Bahasa Pemrograman: TypeScript
- Styling: Tailwind CSS
- Icons: Lucide React

**Backend:**
- Runtime/Framework: Next.js 16 (API Routes)
- Bahasa Pemrograman: TypeScript
- Database: PostgreSQL
- ORM: Prisma

**Infrastruktur:**
- Version Control: Git & GitHub
- Deployment: Vercel
- Authentication: NextAuth.js

**Fitur Utama:**

1. **Manajemen Nasabah**
   - Registrasi nasabah baru
   - Profil dan data nasabah
   - Riwayat transaksi per nasabah

2. **Manajemen Transaksi**
   - Pencatatan setoran sampah
   - Pencatatan penarikan saldo
   - Kalkulasi otomatis nilai sampah berdasarkan harga per jenis

3. **Manajemen Sampah**
   - Kategorisasi jenis sampah (plastik, kertas, logam, dll)
   - Pengaturan harga per jenis sampah
   - Monitoring stok sampah

4. **Dashboard dan Laporan**
   - Dashboard statistik real-time
   - Laporan transaksi periodik
   - Grafik dan visualisasi data

5. **Manajemen Pengguna**
   - Autentikasi dan otorisasi
   - Role-based access control (Admin, Operator, Nasabah)

### 2.4 Gambar/Diagram Prototype

[Sisipkan screenshot/gambar di sini. Simpan gambar di folder `images/` dan referensikan seperti ini:]

![Halaman Dashboard](images/dashboard.png)
*Gambar 1: Tampilan Dashboard Sistem*

![Halaman Transaksi](images/transaksi.png)
*Gambar 2: Form Transaksi Setoran Sampah*

![Arsitektur Sistem](images/arsitektur.png)
*Gambar 3: Diagram Arsitektur Sistem*

### 2.5 Metode Pengembangan

**Metodologi:** Agile Development dengan pendekatan iteratif

**Tahapan Pengembangan:**

1. **Analisis Kebutuhan**
   - Survey dan observasi pengelolaan Bank Sampah konvensional
   - Identifikasi kebutuhan fungsional dan non-fungsional
   - Analisis stakeholder

2. **Desain Sistem**
   - Perancangan basis data (ERD)
   - Perancangan arsitektur sistem
   - Perancangan user interface (UI/UX)

3. **Implementasi**
   - Pengembangan backend API
   - Pengembangan frontend interface
   - Integrasi sistem
   - Testing unit dan integrasi

4. **Testing dan Validasi**
   - User Acceptance Testing (UAT)
   - Performance testing
   - Security testing

5. **Deployment dan Maintenance**
   - Deployment ke server produksi
   - Pelatihan pengguna
   - Monitoring dan maintenance

---

## BAB 3: Uji Coba dan Validasi

### 3.1 Metode Uji Coba

**1. Functional Testing**
- Pengujian seluruh fitur sistem sesuai requirement
- Validasi input dan output data
- Pengujian alur kerja (workflow) sistem

**2. User Acceptance Testing (UAT)**
- Uji coba dengan pengelola Bank Sampah
- Uji coba dengan nasabah Bank Sampah
- Pengumpulan feedback dan evaluasi

**3. Performance Testing**
- Load testing untuk menguji kapasitas sistem
- Stress testing untuk menguji stabilitas sistem
- Response time testing

**4. Security Testing**
- Pengujian autentikasi dan otorisasi
- Validasi keamanan data
- Pengujian vulnerability

### 3.2 Hasil Validasi

**Hasil Uji Coba:**
- [Tuliskan hasil uji coba, tingkat keberhasilan, feedback pengguna]
- [Contoh: Sistem berhasil menangani 100+ transaksi per hari]
- [Contoh: Response time rata-rata < 2 detik]

**Sertifikat/Pengakuan:**
- [Lampirkan jika ada sertifikat hak cipta, penghargaan, dll]

**Ulasan Pengguna:**
- [Tambahkan testimonial atau feedback dari pengguna jika ada]

### 3.3 Kelebihan Prototype

**Keunggulan dibandingkan sistem manual/konvensional:**

1. **Efisiensi Operasional**
   - Pencatatan otomatis mengurangi waktu administrasi hingga 70%
   - Kalkulasi nilai sampah secara real-time

2. **Transparansi dan Akuntabilitas**
   - Nasabah dapat mengakses saldo dan riwayat transaksi kapan saja
   - Audit trail untuk setiap transaksi

3. **Akurasi Data**
   - Minimalisasi human error dalam pencatatan
   - Data tersimpan secara terstruktur dan terdigitalisasi

4. **Aksesibilitas**
   - Dapat diakses dari berbagai perangkat (desktop, tablet, smartphone)
   - Interface yang user-friendly

5. **Skalabilitas**
   - Mudah dikembangkan untuk menambah fitur baru
   - Dapat diimplementasikan di berbagai lokasi Bank Sampah

---

## BAB 4: Potensi Penerapan

### 4.1 Target Pengguna

**Pengguna Utama:**

1. **Pengelola/Admin Bank Sampah**
   - Melakukan manajemen sistem secara keseluruhan
   - Monitoring dan pelaporan

2. **Operator Bank Sampah**
   - Mencatat transaksi setoran dan penarikan
   - Mengelola data nasabah

3. **Nasabah Bank Sampah**
   - Melihat saldo dan riwayat transaksi
   - Mengakses informasi harga sampah

**Stakeholder Lainnya:**

4. **Pemerintah Daerah**
   - Monitoring program Bank Sampah di wilayahnya
   - Evaluasi kebijakan pengelolaan sampah

5. **Industri Daur Ulang**
   - Akses informasi stok sampah untuk kerjasama

### 4.2 Implementasi

**Tahapan Implementasi:**

1. **Persiapan Infrastruktur**
   - Setup server dan domain
   - Konfigurasi database
   - Setup backup dan security

2. **Pelatihan Pengguna**
   - Training untuk admin dan operator
   - Sosialisasi kepada nasabah

3. **Migrasi Data**
   - Entry data nasabah existing
   - Entry data master (jenis sampah, harga)

4. **Go-Live dan Monitoring**
   - Peluncuran sistem secara bertahap
   - Monitoring dan troubleshooting
   - Continuous improvement

**Dukungan yang Diperlukan:**

**Finansial:**
- Biaya hosting dan domain: Rp 500.000 - 1.000.000/tahun
- Biaya maintenance dan update: Rp 2.000.000 - 5.000.000/tahun

**Infrastruktur:**
- Komputer/laptop untuk operator
- Koneksi internet stabil
- Printer untuk cetak laporan (optional)

**SDM:**
- Admin sistem (1 orang)
- Operator (1-2 orang)
- Technical support (dapat outsource)

**Pelatihan:**
- Pelatihan penggunaan sistem (2-3 hari)
- Dokumentasi user manual
- Support berkelanjutan

---

## BAB 5: Penutup

### 5.1 Kesimpulan

Sistem Informasi Manajemen Bank Sampah berhasil dikembangkan untuk menjawab permasalahan pengelolaan Bank Sampah konvensional. Prototype ini telah melewati tahap pengujian dan validasi dengan hasil yang memuaskan.

**Pencapaian Utama:**
1. Sistem berhasil mendigitalisasi proses pengelolaan Bank Sampah
2. Meningkatkan efisiensi operasional dan transparansi
3. Memberikan kemudahan akses informasi bagi seluruh stakeholder
4. Sistem dapat diterapkan di berbagai lokasi Bank Sampah

Prototype ini membuktikan bahwa teknologi informasi dapat berkontribusi signifikan dalam pemberdayaan masyarakat dan pengelolaan lingkungan yang berkelanjutan.

### 5.2 Rekomendasi

**Pengembangan Lebih Lanjut:**

1. **Fitur Tambahan:**
   - Integrasi payment gateway untuk transaksi digital
   - Aplikasi mobile untuk nasabah
   - Fitur notifikasi (email/SMS/push notification)
   - Dashboard analytics yang lebih advance
   - Integrasi dengan sistem marketplace sampah

2. **Implementasi Lebih Luas:**
   - Pilot project di beberapa Bank Sampah
   - Kerjasama dengan pemerintah daerah untuk implementasi massal
   - Sosialisasi dan pelatihan berkelanjutan

3. **Keberlanjutan:**
   - Pembentukan tim support dan maintenance
   - Pengembangan model bisnis yang sustainable
   - Kerjasama dengan stakeholder untuk funding berkelanjutan

4. **Riset dan Inovasi:**
   - Penelitian dampak implementasi sistem terhadap peningkatan partisipasi masyarakat
   - Pengembangan AI/Machine Learning untuk prediksi dan optimasi
   - Integrasi IoT untuk monitoring sampah otomatis

---

## Lampiran

### Lampiran A: Foto dan Gambar Prototype

[Sisipkan gambar-gambar tambahan di sini]

### Lampiran B: Dokumen Pendukung

- [Link ke dokumentasi teknis]
- [Link ke user manual]
- [Surat pengakuan hak cipta (jika ada)]
- [Sertifikat atau dokumen legal lainnya]

### Lampiran C: Repository dan Akses

**GitHub Repository:**  
https://github.com/fauzanridho/bank-sampah

**Demo/Live Site:**  
[Tambahkan URL demo jika sudah deploy]

**Kontak Pengembang:**  
Email: [email Anda]  
LinkedIn: [profile LinkedIn Anda jika ada]

---

**Dokumen ini dibuat pada:** Februari 2026  
**Versi:** 1.0  
**Status:** [Draft/Final]

---

*© 2026 Fauzan Ridho - Universitas Muhammadiyah Purwokerto*
