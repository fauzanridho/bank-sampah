# 🌱 Bank Sampah Digital - Desa Penggarutan

Aplikasi web Bank Sampah untuk masyarakat Desa Penggarutan, Bumiayu, Brebes. Membantu pengelolaan sampah berbasis komunitas dengan sistem poin.

![Bank Sampah](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue?style=flat-square&logo=postgresql)
![Prisma](https://img.shields.io/badge/Prisma-ORM-teal?style=flat-square&logo=prisma)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?style=flat-square&logo=tailwindcss)

## ✨ Fitur

### 👤 Nasabah (Masyarakat)

- ✅ Registrasi & Login
- ✅ Dashboard dengan saldo poin
- ✅ Form setor sampah dengan estimasi poin otomatis
- ✅ Riwayat setoran sampah
- ✅ Jadwal penjemputan sampah
- ✅ Profil pengguna

### 👨‍💼 Admin

- ✅ Dashboard dengan statistik lengkap
- ✅ Kelola nasabah (CRUD)
- ✅ Validasi transaksi setoran
- ✅ Kelola jadwal penjemputan
- ✅ Laporan bulanan
- ✅ Export PDF & Excel

## 🛠️ Tech Stack

- **Frontend & Backend:** Next.js 16 (App Router)
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Styling:** Tailwind CSS
- **Authentication:** NextAuth.js
- **Icons:** Lucide React
- **Export:** jsPDF & XLSX

## 📦 Instalasi

### Prasyarat

- Node.js 18+
- PostgreSQL 14+
- npm atau yarn

### Langkah Instalasi

1. **Clone repository**

   ```bash
   git clone https://github.com/yourusername/bank-sampah.git
   cd bank-sampah
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Setup environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit file `.env`:

   ```env
   DATABASE_URL="postgresql://postgres:password@localhost:5432/bank_sampah?schema=public"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"
   ```

4. **Buat database PostgreSQL**

   ```bash
   createdb bank_sampah
   ```

5. **Jalankan migrasi database**

   ```bash
   npm run db:push
   ```

6. **Seed data awal (opsional)**

   ```bash
   npm run db:seed
   ```

7. **Jalankan aplikasi**

   ```bash
   npm run dev
   ```

8. **Buka browser**
   ```
   http://localhost:3000
   ```

## 👤 Akun Demo

Setelah menjalankan seed:

| Role    | Email               | Password   |
| ------- | ------------------- | ---------- |
| Admin   | admin@banksampah.id | admin123   |
| Nasabah | budi@example.com    | nasabah123 |
| Nasabah | siti@example.com    | nasabah123 |

## 📁 Struktur Folder

```
bank-sampah/
├── prisma/
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed data
├── public/               # Static files
├── src/
│   ├── app/
│   │   ├── api/          # API Routes
│   │   │   ├── auth/     # Authentication
│   │   │   ├── transactions/
│   │   │   ├── schedules/
│   │   │   ├── users/
│   │   │   └── reports/
│   │   ├── admin/        # Admin pages
│   │   ├── dashboard/    # Nasabah pages
│   │   ├── login/
│   │   ├── register/
│   │   └── page.tsx      # Landing page
│   ├── components/
│   │   ├── layout/       # Layout components
│   │   ├── providers/    # Context providers
│   │   └── ui/           # Reusable UI components
│   ├── lib/              # Utilities & helpers
│   └── types/            # TypeScript types
├── .env.example
├── package.json
└── README.md
```

## 🎨 Tema Warna

| Warna  | Hex       | Penggunaan                   |
| ------ | --------- | ---------------------------- |
| Hijau  | `#16A34A` | Warna utama (eco/lingkungan) |
| Orange | `#F97316` | Warna sekunder (aksi/energi) |

## 📊 Database Schema

```
User
├── id (String)
├── name (String)
├── email (String, unique)
├── password (String)
├── phone (String?)
├── address (String?)
├── role (ADMIN | NASABAH)
├── points (Int)
├── transactions []
└── schedules []

Transaction
├── id (String)
├── userId (String)
├── wasteType (Enum)
├── weight (Float)
├── points (Int)
├── status (PENDING | VALIDATED | REJECTED)
├── notes (String?)
└── createdAt/updatedAt

Schedule
├── id (String)
├── userId (String)
├── date (DateTime)
├── time (String)
├── address (String)
├── status (String)
└── notes (String?)
```

## 💰 Harga Poin per Kg

| Jenis Sampah  | Poin/kg |
| ------------- | ------- |
| 🧴 Plastik    | 150     |
| 📄 Kertas     | 100     |
| 🔩 Logam      | 300     |
| 🪟 Kaca       | 75      |
| 🍂 Organik    | 50      |
| 📱 Elektronik | 500     |

## 🚀 Deployment

### Vercel

1. Push ke GitHub
2. Import project di Vercel
3. Tambahkan environment variables
4. Deploy!

### Railway

1. Buat project baru di Railway
2. Tambahkan PostgreSQL service
3. Deploy dari GitHub
4. Tambahkan environment variables

## 📝 Scripts

```bash
npm run dev          # Development server
npm run build        # Build production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema ke database
npm run db:migrate   # Run migrations
npm run db:seed      # Seed database
npm run db:studio    # Open Prisma Studio
```

## 📝 Dokumentasi

Dokumentasi lengkap project ini tersedia di folder [`docs/`](docs/):
- **Laporan Project**: [`docs/laporan/LAPORAN_BANK_SAMPAH.md`](docs/laporan/LAPORAN_BANK_SAMPAH.md)
- **Cara Menggunakan**: [`docs/README.md`](docs/README.md)

Laporan dapat dikonversi ke format PDF/Word menggunakan Pandoc atau tools online.

## 🤝 Kontribusi

1. Fork repository
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 Lisensi

MIT License - lihat file [LICENSE](LICENSE) untuk detail.

## 📞 Kontak

Bank Sampah Desa Penggarutan

- 📍 Desa Penggarutan, Bumiayu, Brebes
- 📞 +62 812 3456 7890
- 📧 banksampah@penggarutan.desa.id

---

Made with 💚 untuk lingkungan yang lebih bersih.
