# School Data Web Application

A mini-project built with **Next.js 15**, **React**, **Tailwind CSS**, and **MySQL**.

It allows you to **add schools** (including image upload) and **browse them** in a responsive, card-style grid similar to UniformApp.

---

## ✨ Features

- Add new school with full form validation (React-Hook-Form)
- Upload and store school images (`/public/schoolImages`)
- Display schools in a responsive grid (mobile → desktop)
- MySQL database integration (via `mysql2` pool)
- REST-like API route (`/api/schools`) using `next-connect`
- Modern styling with Tailwind & Google Poppins font

---

## 🗄️ Database Schema

```sql
CREATE TABLE IF NOT EXISTS schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name TEXT,
  address TEXT,
  city TEXT,
  state TEXT,
  contact VARCHAR(50),
  image TEXT,
  email_id TEXT
);
```

Feel free to add indexes (e.g., `city`) if the table will grow large.

---

## ⚙️ Local Setup

1. **Clone & install**
   ```bash
   git clone https://github.com/yourname/school-data-webapp.git
   cd school-data-webapp
   npm install
   ```
2. **Environment variables** – create `.env.local` in the project root:
   ```dotenv
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=yourpassword
   DB_NAME=school_db
   ```
3. **Prepare the database** (use MySQL CLI or GUI):
   ```bash
   mysql -u root -p < schema.sql  # or run the CREATE TABLE manually
   ```
4. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000 in your browser.

---

## 🔌 API Endpoints

| Method | Endpoint        | Description                    |
| ------ | --------------- | ------------------------------ |
| GET    | `/api/schools`  | List all schools               |
| POST   | `/api/schools`  | Add a new school (multipart)   |

### POST `/api/schools` body (multipart form-data)

| Field      | Type   | Required | Notes             |
| ---------- | ------ | -------- | ----------------- |
| `name`     | text   | ✔        |                   |
| `address`  | text   | ✔        |                   |
| `city`     | text   | ✔        |                   |
| `state`    | text   |          |                   |
| `contact`  | text   |          | Phone / mobile    |
| `email_id` | text   |          | Valid email       |
| `image`    | file   | ✔        | JPG / PNG ≤ ~2 MB |

---

## 📂 Project Structure (key paths)

```
.
├─ pages/
│  ├─ addSchool.jsx       # Add school form
│  ├─ showSchools.jsx     # Grid listing
│  ├─ api/
│  │  └─ schools.js       # API route
│  └─ index.js            # Redirect to /showSchools
├─ components/
│  ├─ NavBar.jsx          # Top navigation bar
│  └─ SchoolCard.jsx      # School card display
├─ lib/db.js              # MySQL connection pool
├─ public/schoolImages/   # Uploaded images (runtime)
└─ styles/globals.css     # Tailwind directives
```

---

## 🚀 Deployment

1. **Push to GitHub**
2. **Vercel**
   - Import project → select repo
   - Set **Environment Variables** (`DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`)
   - Click **Deploy**
3. Add a hosted MySQL service (PlanetScale, Neon, etc.) if local DB isn’t accessible publicly.

---

## 📝 License

MIT – use it, fork it, improve it.
