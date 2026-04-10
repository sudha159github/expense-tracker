# 💎 Expense Tracker

A premium, full-stack financial management application with a high-end **Glassmorphism UI**. Track your income, expenses, and overall balance with real-time updates and a sleek dark-mode dashboard.

![Dashboard Preview](https://via.placeholder.com/800x450.png?text=Expense+Tracker+Glassmorphism+UI)

## ✨ Features
- **Modern UI**: Full Glassmorphism design with vibrant gradients and smooth transitions.
- **Real-time Stats**: Instant calculation of Total Balance, Income, and Expenses.
- **Transaction History**: Detailed ledger of your recent financial activities.
- **Category Management**: Organized by icons (Salary, Food, Rent, etc.) for quick scanning.
- **Currency Support**: Fully localized to **Rs.** for a personalized experience.
- **Secure Backend**: Robust Node.js API with a MySQL relational database.

## 🚀 Tech Stack
- **Frontend**: Vanilla JavaScript, CSS3 (Custom Design System), HTML5.
- **Backend**: Node.js, Express.js.
- **Database**: MySQL.
- **Environment**: Dotenv for secure configuration.

---

## 🛠️ Setup & Installation

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [MySQL Server](https://dev.mysql.com/downloads/installer/)

### 2. Database Configuration
1. Open **MySQL Workbench** or your preferred CLI.
2. Run the following initialization script to create the database and user:
   ```sql
   CREATE DATABASE IF NOT EXISTS expense_tracker;
   CREATE USER IF NOT EXISTS 'tracker_user'@'localhost' IDENTIFIED BY 'tracker_pass';
   GRANT ALL PRIVILEGES ON expense_tracker.* TO 'tracker_user'@'localhost';
   FLUSH PRIVILEGES;
   ```
3. Import the schema and seed data:
   - Navigate to the `/database` folder.
   - Run `schema.sql` to create tables.
   - Run `seed.sql` to populate default categories.

### 3. Backend Setup
1. Open your terminal in the `server` folder:
   ```bash
   cd server
   npm install
   ```
2. Verify the `.env` file exists in the `server` folder with the following credentials:
   ```env
   PORT=5000
   DB_HOST=127.0.0.1
   DB_USER=tracker_user
   DB_PASSWORD=tracker_pass
   DB_NAME=expense_tracker
   ```

### 4. Run the App
```bash
node server.js
```
The application will be live at: **http://localhost:5000**

---

## 📂 Project Structure
```text
├── database/         # SQL Schema and Seed data
├── public/           # Frontend (HTML, CSS, JS)
└── server/           # Backend (Express API, DB config)
```

## 📡 API Endpoints
- `GET /api/stats`: Get balance, income, and expense totals.
- `GET /api/categories`: List all financial categories.
- `GET /api/transactions`: Get the last 50 transactions.
- `POST /api/transactions`: Create a new transaction.
- `DELETE /api/transactions/:id`: Remove a transaction.

---

## 📜 License
This project is open-source and available under the [MIT License](LICENSE).
