const express = require('express');
const cors = require('cors');
const path = require('path');
const pool = require('./db');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// --- API Routes ---

// 1. Get Summary Stats
app.get('/api/stats', async (req, res) => {
    try {
        const [incomeRows] = await pool.query(`
            SELECT SUM(amount) as total FROM transactions t
            JOIN categories c ON t.category_id = c.id
            WHERE c.type = 'income'
        `);
        const [expenseRows] = await pool.query(`
            SELECT SUM(amount) as total FROM transactions t
            JOIN categories c ON t.category_id = c.id
            WHERE c.type = 'expense'
        `);
        
        const income = incomeRows[0].total || 0;
        const expenses = expenseRows[0].total || 0;
        const balance = income - expenses;
        
        res.json({ balance, income, expenses });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. Get All Categories
app.get('/api/categories', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM categories ORDER BY name ASC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. Get Transactions (Recent first)
app.get('/api/transactions', async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT t.*, c.name as category_name, c.type as category_type, c.icon as category_icon
            FROM transactions t
            JOIN categories c ON t.category_id = c.id
            ORDER BY t.date DESC, t.id DESC
            LIMIT 50
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 4. Add Transaction
app.post('/api/transactions', async (req, res) => {
    const { category_id, amount, description, date } = req.body;
    if (!category_id || !amount || !date) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    try {
        const [result] = await pool.query(
            'INSERT INTO transactions (category_id, amount, description, date) VALUES (?, ?, ?, ?)',
            [category_id, amount, description, date]
        );
        res.status(201).json({ id: result.insertId, ...req.body });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 5. Delete Transaction
app.delete('/api/transactions/:id', async (req, res) => {
    try {
        await pool.query('DELETE FROM transactions WHERE id = ?', [req.params.id]);
        res.json({ message: 'Transaction deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
