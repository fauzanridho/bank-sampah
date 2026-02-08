# Dokumentasi Project Bank Sampah

Folder ini berisi dokumentasi lengkap untuk project Sistem Informasi Manajemen Bank Sampah.

## Struktur Folder

```
docs/
├── laporan/
│   ├── LAPORAN_BANK_SAMPAH.md      # Laporan utama
│   ├── images/                      # Folder untuk gambar/screenshot
│   ├── lampiran/                    # Folder untuk dokumen pendukung
│   └── exports/                     # Folder untuk hasil export PDF/Word
└── README.md                        # File ini
```

## Cara Menggunakan

### 1. Edit Laporan

Edit file `laporan/LAPORAN_BANK_SAMPAH.md` dan isi bagian-bagian yang masih kosong dengan informasi project Anda.

### 2. Tambahkan Gambar

- Simpan screenshot/gambar di folder `laporan/images/`
- Referensikan gambar di Markdown dengan format:
  ```markdown
  ![Deskripsi Gambar](images/nama-file.png)
  ```

### 3. Konversi ke PDF/Word

#### Menggunakan Pandoc (Rekomendasi)

**Install Pandoc:**
- Windows: Download dari https://pandoc.org/installing.html
- macOS: `brew install pandoc`
- Linux: `sudo apt-get install pandoc`

**Convert ke PDF:**
```bash
cd docs/laporan
pandoc LAPORAN_BANK_SAMPAH.md -o exports/Laporan_Bank_Sampah.pdf --pdf-engine=xelatex -V geometry:margin=1in
```

**Convert ke Word:**
```bash
cd docs/laporan
pandoc LAPORAN_BANK_SAMPAH.md -o exports/Laporan_Bank_Sampah.docx
```

#### Alternatif Online (Tanpa Install)

1. **Dillinger.io**
   - Buka https://dillinger.io/
   - Copy-paste isi Markdown
   - Export ke PDF atau Word

2. **StackEdit**
   - Buka https://stackedit.io/
   - Import file Markdown
   - Export ke format yang diinginkan

3. **Markdown to PDF (VSCode Extension)**
   - Install extension "Markdown PDF" di VSCode
   - Buka file Markdown
   - Klik kanan > Markdown PDF: Export (pdf)

## Tips

### Formatting Tips

- Gunakan `#` untuk heading (# = H1, ## = H2, dst)
- Gunakan `**bold**` untuk teks tebal
- Gunakan `*italic*` untuk teks miring
- Gunakan `` `code` `` untuk inline code
- Gunakan code blocks dengan ``` untuk kode

### Screenshot Tips

1. Gunakan tools seperti:
   - Windows: Snipping Tool / Win + Shift + S
   - macOS: Cmd + Shift + 4
   - Linux: Screenshot/Flameshot

2. Resize gambar agar tidak terlalu besar (max 1920px width)

3. Simpan dengan nama yang deskriptif:
   - ✅ `dashboard-admin.png`
   - ✅ `form-transaksi.png`
   - ❌ `screenshot1.png`

### Best Practices

1. **Commit secara berkala** saat mengedit dokumentasi
2. **Backup file** sebelum melakukan perubahan besar
3. **Preview Markdown** di GitHub atau editor sebelum export
4. **Konsisten dalam penamaan** file dan folder

## Template Alternatif

Jika butuh format berbeda, template ini bisa disesuaikan untuk:
- Laporan Tugas Akhir
- Dokumentasi API
- User Manual
- Technical Documentation
- Proposal Project

## Dukungan

Jika ada pertanyaan atau butuh bantuan:
1. Buat issue di repository ini
2. Lihat dokumentasi Markdown: https://www.markdownguide.org/
3. Lihat dokumentasi Pandoc: https://pandoc.org/MANUAL.html

---

*Happy documenting! 📝*
