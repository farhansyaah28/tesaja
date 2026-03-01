# Express Vercel Starter

🚀 Starter project untuk Node.js + Express dengan HTML & CSS murni, siap deploy ke Vercel menggunakan serverless functions.

## 📁 Struktur Folder

```
project-root/
├── api/
│   └── index.js        # Express app (serverless entry point)
├── public/
│   └── css/
│       └── style.css   # Stylesheet
├── views/
│   ├── index.html      # Homepage
│   ├── about.html      # About page
│   └── 404.html        # Error page
├── vercel.json         # Konfigurasi Vercel
├── package.json        # Dependencies
└── README.md           # Dokumentasi
```

## 🛠️ Tech Stack

- **Runtime:** Node.js 18+
- **Framework:** Express.js
- **Frontend:** HTML5 + CSS3 (tanpa framework)
- **Deployment:** Vercel Serverless Functions

## 🚀 Cara Menjalankan Lokal

### 1. Install Dependencies

```bash
npm install
```

### 2. Jalankan Development Server

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### 3. (Opsional) Menggunakan Vercel CLI

```bash
npm run vercel-dev
```

## 📡 API Endpoints

| Method | Endpoint      | Deskripsi                    |
|--------|---------------|------------------------------|
| GET    | `/`           | Halaman utama (index.html)   |
| GET    | `/about`      | Halaman about                |
| GET    | `/api/hello`  | Contoh API endpoint          |
| POST   | `/api/data`   | Contoh POST endpoint         |

### Contoh Response `/api/hello`

```json
{
  "success": true,
  "message": "Hello from Express API!",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🌐 Deploy ke Vercel

### Langkah 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Langkah 2: Login ke Vercel

```bash
vercel login
```

Ikuti instruksi untuk login dengan email atau GitHub.

### Langkah 3: Deploy Project

Dari root folder project, jalankan:

```bash
vercel
```

Untuk pertama kali, Vercel akan menanyakan beberapa pertanyaan:
- **Set up and deploy?** → `Y`
- **Which scope?** → Pilih akun Anda
- **Link to existing project?** → `N` (untuk project baru)
- **Project name?** → Masukkan nama atau tekan Enter untuk default
- **In which directory is your code located?** → `./` (tekan Enter)

### Langkah 4: Deploy ke Production

```bash
vercel --prod
```

### Langkah 5: Selesai! 🎉

Vercel akan memberikan URL production seperti:
```
https://your-project-name.vercel.app
```

## 📝 Deploy via GitHub (Rekomendasi)

### Langkah 1: Push ke GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/repo-name.git
git push -u origin main
```

### Langkah 2: Import di Vercel Dashboard

1. Buka [vercel.com](https://vercel.com)
2. Klik **"Add New..."** → **"Project"**
3. Pilih repository GitHub Anda
4. Klik **"Deploy"**

Setiap push ke branch `main` akan otomatis trigger deployment baru.

## ⚙️ Konfigurasi vercel.json

```json
{
  "version": 2,
  "builds": [
    {
      "src": "api/index.js",
      "use": "@vercel/node"
    },
    {
      "src": "public/**",
      "use": "@vercel/static"
    }
  ],
  "routes": [
    {
      "src": "/css/(.*)",
      "dest": "/public/css/$1"
    },
    {
      "src": "/(.*)",
      "dest": "/api/index.js"
    }
  ]
}
```

### Penjelasan:
- **builds**: Mendefinisikan bagaimana file di-build
  - `api/index.js` menggunakan `@vercel/node` untuk serverless
  - `public/**` menggunakan `@vercel/static` untuk static files
- **routes**: Mendefinisikan routing
  - Request ke `/css/*` diarahkan ke folder `public/css`
  - Semua request lain diarahkan ke Express app

## 🔧 Menambahkan Route Baru

### 1. Tambahkan HTML di `/views`

```html
<!-- views/contact.html -->
<!DOCTYPE html>
<html>
  <head>
    <link rel="stylesheet" href="/css/style.css">
  </head>
  <body>
    <h1>Contact Page</h1>
  </body>
</html>
```

### 2. Tambahkan Route di `/api/index.js`

```javascript
app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/contact.html'));
});
```

## 📌 Tips & Best Practices

1. **Static Files**: Letakkan semua asset (CSS, JS, images) di folder `public/`
2. **Environment Variables**: Gunakan Vercel dashboard untuk menambahkan env vars
3. **API Routes**: Prefix dengan `/api/` untuk membedakan dari halaman HTML
4. **Error Handling**: Selalu tambahkan 404 dan error handler

## 🐛 Troubleshooting

### Error: Cannot find module 'express'
```bash
npm install
```

### Static files tidak tampil
Pastikan path di HTML menggunakan `/css/style.css` (dengan slash di depan)

### Perubahan tidak muncul setelah deploy
```bash
vercel --prod --force
```

## 📄 License

MIT License - Bebas digunakan dan dimodifikasi.

---

Made with ❤️ for Indonesian developers
