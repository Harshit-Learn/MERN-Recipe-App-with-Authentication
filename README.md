
# 🍽️ MERN Recipe App with Authentication

A **MERN Stack Recipe Management Application** that allows users to register, log in, create, and save their favorite recipes.
It uses **JWT authentication**, **MongoDB Atlas**, and **Context API** for state management on the frontend.

---

## 🚀 Features

✅ User Authentication (Register & Login with JWT)
✅ Secure Password Hashing (using `bcryptjs`)
✅ Create & Save Recipes
✅ Fetch All Recipes or User-specific Recipes
✅ Protected Routes (Only logged-in users can add or save recipes)
✅ Context API for Global State Management
✅ MongoDB Atlas Integration
✅ CORS Enabled for Cross-Origin Communication
✅ Environment Variables for Secure DB Connection (`.env` file)

---

## 🏗️ Tech Stack

| Layer                   | Technology                                 |
| ----------------------- | ------------------------------------------ |
| **Frontend**            | React.js, Context API, Axios, React Router |
| **Backend**             | Node.js, Express.js                        |
| **Database**            | MongoDB Atlas                              |
| **Authentication**      | JWT (jsonwebtoken)                         |
| **Password Encryption** | bcryptjs                                   |
| **Other Tools**         | dotenv, cors, mongoose                     |

---

## 🗂️ Folder Structure

```
MERN_Recipe_App/
│
├── server.js
├── .env
├── package.json
│
├── Models/
│   ├── User.js
│   ├── Recipe.js
│   └── SavedRecipe.js
│
├── Controllers/
│   ├── user.js
│   └── recipe.js
│
├── Routes/
│   ├── user.js
│   └── recipe.js
│
├── Middleware/
│   └── auth.js
│
├── Frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App_Context.js
│   │   └── components/
│   │       ├── Login.jsx
│   │       ├── Register.jsx
│   │       ├── AddRecipe.jsx
│   │       ├── Home.jsx
│   │       ├── Profile.jsx
│   │       ├── Saved.jsx
│   │       └── Navbar.jsx
│
└── README.md
```

---

## ⚙️ Environment Variables (`.env`)

```
MONGO_URI=your_mongodb_atlas_connection_string
DB_NAME=MERN_Recipe
PORT=3000
```

> ⚠️ Add `.env` in `.gitignore` to keep secrets safe.

---

## 🔌 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Harshit-Learn/MERN-Recipe-App-with-Authentication.git
cd mern-recipe-app
```

### 2️⃣ Install dependencies

**Backend:**

```bash
npm install
```

**Frontend:**

```bash
cd frontend
npm install
```

### 3️⃣ Create `.env` file (in root)

```bash
MONGO_URI=your_mongodb_atlas_connection_string
DB_NAME=MERN_Recipe
PORT=3000
```

### 4️⃣ Run the backend

```bash
npx nodemon server.js
```

### 5️⃣ Run the frontend

```bash
npm run dev
```

---

## 🔁 API Endpoints

| Method | Endpoint        | Description           | Protected |
| ------ | --------------- | --------------------- | --------- |
| POST   | `/api/register` | Register new user     | ❌         |
| POST   | `/api/login`    | Login and get JWT     | ❌         |
| GET    | `/api/user`     | Get user profile      | ✅         |
| POST   | `/api/add`      | Add new recipe        | ✅         |
| GET    | `/api/`         | Get all recipes       | ❌         |
| GET    | `/api/:id`      | Get recipe by ID      | ❌         |
| GET    | `/api/user/:id` | Get recipe by user ID | ❌         |
| POST   | `/api/:id`      | Save recipe by ID     | ✅         |
| GET    | `/api/saved`    | Get saved recipes     | ✅         |

---

## 🔐 Authentication Flow

1. User **registers** → password hashed using `bcryptjs`
2. On **login**, a **JWT token** is created with user ID
3. Token is sent in header as `Auth` for protected routes
4. `auth.js` middleware verifies token and attaches user to `req.user`
5. Recipe creation routes use `req.user` to store user reference in DB

---


## 💡 Future Improvements

* [ ] Add **Update & Delete Recipe** features (Full CRUD)
* [ ] Implement **User Profile Edit** functionality
* [ ] Add **Search & Filter Recipes**
* [ ] Image Upload using **Cloudinary**
* [ ] Pagination for better performance
* [ ] Dark/Light Theme Toggle
* [ ] Deploy to **Render / Vercel**

---

## 🧰 Tools Used

* **VS Code** – for development
* **MongoDB Atlas** – for database
* **Thunder Client / Postman** – for API testing
* **GitHub** – for version control
* **Vercel** / **Render** – for deployment (optional)
