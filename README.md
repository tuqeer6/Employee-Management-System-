# Employee Management System

A **role-based Employee Management System** built with **React**, **Context API**, and **localStorage**. This app allows **admins to assign tasks** to employees and **employees to view/manage their tasks**. All data is stored locally and the UI updates in real-time using React state and context.

---

## 📌 Features

### 🔐 Authentication
- Admin and Employee login
- Persistent session using localStorage

### 🧑‍💼 Admin Dashboard
- Create tasks and assign them to employees
- Real-time task counts: New, Active, Completed, Failed
- Task assignment updates both context and localStorage
- User-friendly interface with Tailwind CSS

### 👨‍💻 Employee Dashboard
- View all assigned tasks
- Track task status (New, Active, Completed, Failed)
- Organized task list by status
- Responsive and interactive UI

---

## 🧪 Tech Stack

- **React** (Functional Components, Hooks)
- **JavaScript (ES6+)**
- **Tailwind CSS**
- **Context API** for global state management
- **localStorage** for persistent data
- **useState & useEffect hooks**
- Two-way binding for forms

---

## 📂 Folder Structure

src/
│── components/
│ ├── Auth/ # Login page
│ ├── Deshboard/ # Admin & Employee dashboards
│ ├── TaskList/ # Task components (Accept, Complete, Failed, New)
│── context/
│ └── AuthProvider.jsx
│── utils/
│ └── localStorage.js
│── App.jsx


---

## 🛠️ Setup & Installation

1. **Clone repository**
```bash
git clone https://github.com/tuqeer6/Employee-Management-System-.git


npm install

npm run dev

credentails are avaliable in localStorage.jsx file for admin and employees

✨ Usage

Admin logs in and assigns tasks to employees

Employees log in to view their tasks

Tasks update in real-time using Context API

All data is stored in localStorage and persists between sessions

🚀 Features Highlights

Role-based dashboards (Admin/Employee)

Task creation and assignment

Task status tracking

Real-time UI updates

Persistent data without backend

Responsive design with Tailwind CSS

📌 Notes

No backend; all data is stored in the browser's localStorage

Refreshing the page maintains session using localStorage

Designed for learning React state management and task flow


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
