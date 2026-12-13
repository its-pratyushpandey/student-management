# Student Management System (MERN Stack)

A clean, modern, and beginner-friendly Student Management System built with **MongoDB, Express.js, React.js (Vite), and Node.js**.

## Project Structure

```text
student-management-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── studentController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── .env.example
│   ├── package.json
│   ├── seed.js
│   └── server.js
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.jsx
    │   │   ├── StudentFormModal.jsx
    │   │   ├── StudentTable.jsx
    │   │   └── TopNav.jsx
    │   ├── services/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env.example
    ├── index.html
    ├── package.json
    └── vite.config.js
```

## Setup & Installation

### 1. Backend Setup
1. Open a terminal and navigate to `backend`:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from `.env.example` and add your MongoDB Atlas connection string:
   ```bash
   cp .env.example .env
   ```
   Update `MONGO_URI` in `.env`:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/student_management?retryWrites=true&w=majority
   ```
4. Seed sample student records (optional, useful for initial testing):
   ```bash
   npm run seed
   ```
5. Start the backend server:
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Open a second terminal and navigate to `frontend`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` from `.env.example` (default points to `http://localhost:5000/api`):
   ```bash
   cp .env.example .env
   ```
4. Start the React development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173` in your browser.

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/students` | Fetch all students (supports `?search=` query) |
| `POST` | `/api/students` | Add a new student |
| `PUT` | `/api/students/:id` | Update student details |
| `DELETE` | `/api/students/:id` | Delete a student |
# student-management
