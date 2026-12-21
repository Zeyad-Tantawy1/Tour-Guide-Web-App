# 🏛️ EgyptExploreHub — Tour Guide Web App

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65)

A tourism website for exploring Egypt: browse tour packages for Cairo, Giza and Alexandria, book a trip, and manage
your account. Admins get a dashboard to manage packages and clients. Built as a team web-development project at
Misr International University.

## ✨ Features

**Visitors and clients**
* Home page with daily tours, tours by type and Egypt package tours; city pages for Cairo, Giza and Alexandria
* Package details, a page listing all packages, and a trip booking form
* Sign up and log in with validation (email format, 18+ age check, password length)
* Profile page: update name, email and password (profile pictures via Multer); change password with a current-password check
* Currency converter and language switcher

**Admins**
* Admin panel to add, edit, view and remove packages and manage clients
* Analytics page
* JSON API of all packages at `/api`

**Security**
* Passwords hashed with **bcrypt**; sessions use a signed **JWT** in an `httpOnly`, `sameSite` cookie (2 h)
* Admin routes check the logged-in user's role on every request

## 🧱 Architecture

```
api/index.js              Express app: EJS views, static files, cookie parser, MongoDB connection, routers
routes/main.js            public pages, auth, booking, profile, change password
routes/admin.js           admin panel (role-protected)
routes/external.js        /api → packages as JSON
controllers/              auth (signup, login, JWT), packages (CRUD), users, home pages
controllers/middleware/   authMiddleware (JWT check), checkUser (loads the user), uploadMiddleware (multer)
models/                   Mongoose models: users, packages, bookings, comments
pages/                    EJS templates: main/ for the site, adminstuff/ for the admin panel
public/                   CSS, client-side JS (forms, fetch calls), images, video
```

## 🚀 Run it

You need Node.js 18+ and MongoDB (local or Atlas).

```bash
git clone https://github.com/Zeyad-Tantawy1/Tour-Guide-Web-App-.git
cd Tour-Guide-Web-App-
npm install
cp .env.example .env        # then set DB_URL and JWT_SECRET
npm start                   # http://localhost:3000
```

To make an account an admin, set its `category` to `"Admin"` in the `users` collection.

## 🛠️ Tech

Node.js · Express · MongoDB · Mongoose · EJS · bcrypt · JSON Web Tokens · Multer · Validator · date-fns · Bootstrap · Sass

---

Team project at **Misr International University** · Zeyad Tantawy ·
[LinkedIn](https://www.linkedin.com/in/zeyad-tantawy-6a5859314/) · [GitHub](https://github.com/Zeyad-Tantawy1)
