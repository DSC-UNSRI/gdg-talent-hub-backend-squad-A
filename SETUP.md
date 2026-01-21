# 🛠️ Development Setup Guide — GDG Talent Hub Backend

Panduan ini digunakan untuk menyiapkan **environment development** di laptop masing-masing engineer.

Project ini menggunakan **arsitektur Hybrid**:

- **Aplikasi (Node.js):** Berjalan langsung di laptop (Local)
- **Database (PostgreSQL):** Berjalan di dalam **Docker Container**

---

## 1️⃣ Install Tools Utama (WAJIB)

### A. Windows Subsystem for Linux (WSL 2)

> **Khusus pengguna Windows**

WSL memungkinkan kita menjalankan perintah Linux dengan performa yang lebih stabil untuk Node.js.

**Langkah-langkah:**

1. Buka **PowerShell** sebagai **Administrator**
2. Jalankan perintah:
   ```bash
   wsl --install
   ```
3. Restart laptop
4. Buka aplikasi **Ubuntu**
5. Buat **username & password** baru

---

### B. Docker Desktop (Untuk Database)

PostgreSQL **tidak diinstall manual**, melainkan dijalankan lewat Docker agar environment tetap bersih.

1. Download & install **Docker Desktop**
2. Jalankan Docker Desktop
3. **Windows User:**  
   Masuk ke `Settings → Resources → WSL Integration`  
   Centang distro **Ubuntu** yang digunakan

---

### C. Node.js (Lokal via NVM)

Install Node.js **di Ubuntu/WSL**, bukan installer Windows.

```bash
# 1. Install NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash

# 2. Restart terminal Ubuntu

# 3. Install Node.js LTS
nvm install --lts
nvm use --lts

# 4. Cek versi
node -v
npm -v
```

---

### D. DBeaver (Database Client)

Digunakan untuk melihat dan mengelola database secara visual.

- Download **DBeaver Community**
- Install seperti aplikasi biasa (Windows / macOS)

---

### E. VS Code Extension (PENTING)

Agar Prisma v5 tidak error dan DX lebih nyaman.

Install extension berikut:

- **Prisma** (Publisher: Prisma) → versi `v5.x.x`
- **WSL** (Publisher: Microsoft)
- **ESLint**
- **Prettier**

---

## 2️⃣ Setup Project (Step-by-Step)

### Langkah 1: Clone Repository

Semua perintah dijalankan di **Terminal Ubuntu / WSL**.

```bash
git clone https://github.com/username/gdg-talent-hub-backend.git
cd gdg-talent-hub-backend
```

---

### Langkah 2: Install Dependencies

```bash
npm install
```

---

### Langkah 3: Setup Environment Variable

```bash
cp .env.example .env
```

Buka file `.env` menggunakan VS Code:

```bash
code .env
```

Isi konfigurasi berikut:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/gdg_talent_hub?schema=public"

JWT_SECRET="ganti_dengan_teks_rahasia_terserah_kalian"
PORT=3000
```

---

### Langkah 4: Jalankan Database (Docker)

Pastikan file `docker-compose.yml` ada di root project.

```bash
docker compose up -d
```

Cek status container:

```bash
docker ps
```

Pastikan container PostgreSQL berstatus **Up**.

---

### Langkah 5: Push Schema Prisma

```bash
npm run db:push
```

Jika sukses, akan muncul pesan:

```
🚀 Your database is now in sync
```

---

### Langkah 6: Jalankan Aplikasi

```bash
npm run dev
```

Server akan berjalan di:

👉 http://localhost:3000

---

## ✅ Selesai

Jika semua langkah berhasil:

- Database berjalan di Docker
- API berjalan di lokal
- Prisma sinkron dengan database

Selamat bergabung di **GDG Talent Hub Backend Team** 🚀
