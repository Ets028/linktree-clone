# 🚀 Linktree Clone

Linktree Clone adalah aplikasi web yang memungkinkan pengguna untuk membuat halaman profil sederhana berisi kumpulan tautan mereka (seperti Linktree).  
Dibangun menggunakan **Next.js 15**, **React 19**, **Prisma ORM**, **Tailwind CSS**, dan **TanStack Query** dengan dukungan autentikasi berbasis **JWT**.

---

## ✨ Fitur Utama
- 🔐 **Autentikasi**: Registrasi & login dengan JWT dan bcrypt.
- 🎨 **UI Modern**: Styling menggunakan Tailwind CSS + shadcn/ui + dark mode (next-themes).
- 📊 **Manajemen Data**: Prisma ORM dengan database SQL.
- ⚡ **State Management**: Zustand + TanStack Query untuk caching dan data fetching.
- ✅ **Form Validation**: React Hook Form + Zod.
- 🔄 **API Terintegrasi**: Backend API built-in dengan Next.js API routes.
- 📱 **Responsive**: Desain mobile-friendly.

---

## 🛠️ Tech Stack
- **Frontend**: Next.js 15, React 19, Tailwind CSS, shadcn/ui
- **State Management**: Zustand, TanStack Query
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL / MySQL / SQLite (sesuai konfigurasi Prisma)
- **Auth**: JWT (jsonwebtoken + jose) + bcryptjs
- **Form**: React Hook Form + Zod
- **Utils**: Axios, clsx, class-variance-authority

---

## ⚙️ Instalasi & Menjalankan Project

1. **Clone Repository**
   ```bash
   git clone https://github.com/username/linktree-clone.git
   cd linktree-clone
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # atau
   yarn install
   ```

3. **Setup Database**
   - Edit file `.env` sesuai koneksi database, contoh:
     ```
     DATABASE_URL="postgresql://user:password@localhost:5432/linktree_clone"
     JWT_SECRET="your-secret-key"
     ```
   - Jalankan migrasi Prisma:
     ```bash
     npx prisma migrate dev
     ```

4. **Jalankan Development Server**
   ```bash
   npm run dev
   ```

5. **Build & Production**
   ```bash
   npm run build
   npm start
   ```

---

## 📖 Dokumentasi API (singkat)

### Auth
- `POST /api/auth/register` → Registrasi pengguna baru
- `POST /api/auth/login` → Login dan dapatkan JWT

### Profile & Links
- `GET /api/public/:username` → Ambil profil publik + daftar link
- `POST /api/links` → Tambah link (auth required)
- `PUT /api/links/:id` → Update link (auth required)
- `DELETE /api/links/:id` → Hapus link (auth required)

> 📌 Dokumentasi API lebih lengkap ada di file [api-docs.md](./docs/api-docs.md)

---

## 🤝 Kontribusi
1. Fork repository
2. Buat branch baru (`git checkout -b fitur-baru`)
3. Commit perubahan (`git commit -m 'tambah fitur X'`)
4. Push ke branch (`git push origin fitur-baru`)
5. Ajukan Pull Request

---

## 📜 Lisensi
MIT License © 2025  
Dibuat dengan ❤️ oleh elfrian
