# 📚 BookStore — Full Stack Web App

**React + Material UI** frontend | **Node.js + Express + MongoDB Atlas** backend | **4 til** | **To'lov tizimi**

---

## 🗂️ Loyiha tuzilmasi

```
Books/
├── server/                      ← Backend (Node.js + Express + MongoDB)
│   ├── models/
│   │   ├── Book.js              ← Kitob modeli
│   │   ├── Order.js             ← Buyurtma modeli
│   │   └── Cart.js              ← Savat modeli
│   ├── routes/
│   │   ├── books.js             ← CRUD API
│   │   └── orders.js            ← To'lov + Buyurtma API
│   ├── index.js                 ← Express server
│   ├── seed.js                  ← 30 ta kitob DB ga yozish
│   ├── .env                     ← ⚠️ gitignore'da (o'zingiz to'ldirasiz)
│   └── .env.example             ← .env namunasi
│
└── components/                  ← Frontend (React + MUI + i18next)
    ├── src/
    │   ├── api/booksApi.js      ← Axios API calls
    │   ├── context/CartContext  ← Savat holati (localStorage)
    │   ├── hooks/useBooks.js    ← Custom hooks
    │   ├── i18n/                ← 4 til: uz, ru, en, zh
    │   ├── components/          ← MUI komponentlar
    │   └── pages/
    │       ├── HomePage         ← Asosiy sahifa
    │       ├── BooksPage        ← Katalog (filter/sort/pagination)
    │       ├── BookDetailPage   ← Kitob detali
    │       ├── CartPage         ← Savat
    │       ├── CheckoutPage     ← To'lov (3 qadam)
    │       ├── OrderSuccessPage ← Muvaffaqiyatli buyurtma
    │       └── AdminPage        ← Admin panel
    ├── .env                     ← ⚠️ gitignore'da
    └── .env.example
```

---

## ⚙️ Sozlash va Ishga tushirish

### 1️⃣ Backend `.env` faylini to'ldiring

`server/.env` faylini oching va MongoDB Atlas URL ingizni yozing:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.xxxxx.mongodb.net/booksdb
JWT_SECRET=your_secret_key
STRIPE_SECRET_KEY=sk_test_...
CLIENT_URL=http://localhost:3000
```

### 2️⃣ Backend o'rnatish va ishga tushirish

```bash
cd server
npm install
npm run dev          # http://localhost:5000
```

### 3️⃣ DB ga 30 ta kitob yozish (seed)

```bash
cd server
npm run seed
# ✅ 30 ta kitob MongoDB ga yozildi
```

### 4️⃣ Frontend o'rnatish va ishga tushirish

```bash
cd components
npm install
npm run dev          # http://localhost:3000
```

---

## 🌐 API Endpointlar

| Method | URL | Tavsif |
|--------|-----|--------|
| GET | `/api/books` | Kitoblar (search, genre, available, sort) |
| GET | `/api/books/genres` | Janrlar ro'yxati |
| GET | `/api/books/:id` | Bitta kitob |
| POST | `/api/books` | Kitob qo'shish |
| PUT | `/api/books/:id` | Kitob yangilash |
| DELETE | `/api/books/:id` | Kitob o'chirish |
| POST | `/api/orders/create-payment-intent` | Stripe payment intent |
| POST | `/api/orders` | Buyurtma yaratish |
| GET | `/api/orders/:id` | Buyurtma ma'lumoti |

---

## 🛒 To'lov tizimi

- **3 bosqichli checkout**: Yetkazib berish → To'lov → Ko'rib chiqish
- **Karta to'lov** (Stripe ready) — karta raqami, muddati, CVV
- **Naqd to'lov** — yetkazganda to'lov
- **localStorage** — savat saqlanadi
- **Buyurtma raqami** — `BK-00001` formatida
- **Stok boshqaruvi** — buyurtmada stok kamayadi

---

## 🌍 4 Til

Navbar'dagi 🌐 tugmani bosib til almashtiring:

| Bayroq | Til | Kod |
|--------|-----|-----|
| 🇺🇿 | O'zbekcha | `uz` |
| 🇷🇺 | Русский | `ru` |
| 🇬🇧 | English | `en` |
| 🇨🇳 | 中文 | `zh` |

---

## 🎨 Design

- **Rang sxemasi**: Deep Navy + Violet (`#0f0c29` + `#6c63ff`)
- **MUI v5** — Card, Modal, Skeleton, Loader, Stepper, Badge, Rating
- **Hover animatsiyalar** — kartalar ko'tariladi
- **Responsive** — Mobile + Desktop
- **Dark Navbar** — glassmorphism stil

---

## 🚀 GitHub ga push qilish

```bash
cd /path/to/Books
git init
git add .
git commit -m "feat: BookStore — MongoDB + Cart + Checkout + i18n 4 langs"
git remote add origin https://github.com/your-username/bookstore.git
git push -u origin main
```

> ⚠️ `.env` fayllari `.gitignore` da — hech qachon GitHub ga yuborilmaydi!

---

## 🛠️ Texnologiyalar

| Frontend | Backend |
|----------|---------|
| React 18 | Node.js + Express |
| Material UI v5 | MongoDB + Mongoose |
| React Router v6 | Stripe (to'lov) |
| react-i18next (4 til) | dotenv, cors, bcryptjs |
| Axios | nodemon |
| Vite | JWT (kelajak auth uchun) |
