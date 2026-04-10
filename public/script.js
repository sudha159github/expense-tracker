const API_URL = 'http://localhost:5000/api';

// DOM Elements
const balanceEl = document.getElementById('total-balance');
const incomeEl = document.getElementById('total-income');
const expenseEl = document.getElementById('total-expenses');
const transactionList = document.getElementById('transaction-list');
const categorySelect = document.getElementById('category');
const transactionForm = document.getElementById('transaction-form');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchStats();
    fetchCategories();
    fetchTransactions();
    
    // Set default date to today
    document.getElementById('date').valueAsDate = new Date();
});

// Fetch summary stats
async function fetchStats() {
    try {
        const res = await fetch(`${API_URL}/stats`);
        const data = await res.json();
        
        balanceEl.textContent = formatCurrency(data.balance);
        incomeEl.textContent = formatCurrency(data.income);
        expenseEl.textContent = formatCurrency(data.expenses);
        
        // Update balance progress bar
        const progress = Math.min((data.income > 0 ? (data.balance / data.income) * 100 : 0), 100);
        document.getElementById('balance-progress').style.width = `${Math.max(progress, 0)}%`;
    } catch (err) {
        console.error('Error fetching stats:', err);
    }
}

// Fetch categories for select dropdown
async function fetchCategories() {
    try {
        const res = await fetch(`${API_URL}/categories`);
        const categories = await res.json();
        
        categorySelect.innerHTML = '<option value="" disabled selected>Select category</option>';
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = `${cat.icon} ${cat.name}`;
            categorySelect.appendChild(option);
        });
    } catch (err) {
        console.error('Error fetching categories:', err);
    }
}

// Fetch all transactions
async function fetchTransactions() {
    try {
        const res = await fetch(`${API_URL}/transactions`);
        const transactions = await res.json();
        
        displayTransactions(transactions);
    } catch (err) {
        console.error('Error fetching transactions:', err);
        transactionList.innerHTML = '<div class="error">Failed to load history</div>';
    }
}

// Display transactions in list
function displayTransactions(transactions) {
    if (transactions.length === 0) {
        transactionList.innerHTML = '<div class="empty-state">No transactions yet. Start tracking!</div>';
        return;
    }

    transactionList.innerHTML = '';
    transactions.forEach(t => {
        const isExpense = t.category_type === 'expense';
        const item = document.createElement('div');
        item.className = 'transaction-item';
        item.innerHTML = `
            <div class="item-left">
                <div class="icon-box">${t.category_icon || '📝'}</div>
                <div class="item-info">
                    <h4>${t.description}</h4>
                    <p>${t.category_name} • ${formatDate(t.date)}</p>
                </div>
            </div>
            <div class="item-right">
                <div class="amount ${isExpense ? 'expense' : 'income'}">
                    ${isExpense ? '-' : '+'}${formatCurrency(t.amount)}
                </div>
                <button class="delete-btn" onclick="deleteTransaction(${t.id})">Delete</button>
            </div>
        `;
        transactionList.appendChild(item);
    });
}

// Form Submission
transactionForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        description: document.getElementById('desc').value,
        amount: parseFloat(document.getElementById('amount').value),
        date: document.getElementById('date').value,
        category_id: parseInt(categorySelect.value)
    };

    try {
        const res = await fetch(`${API_URL}/transactions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if (res.ok) {
            transactionForm.reset();
            document.getElementById('date').valueAsDate = new Date();
            showNotification('Transaction added successfully!', 'success');
            refreshData();
        } else {
            const error = await res.json();
            showNotification(error.error || 'Failed to add transaction', 'error');
        }
    } catch (err) {
        showNotification('Server connection error', 'error');
    }
});

// Delete Transaction
async function deleteTransaction(id) {
    if (!confirm('Are you sure you want to delete this transaction?')) return;

    try {
        const res = await fetch(`${API_URL}/transactions/${id}`, { method: 'DELETE' });
        if (res.ok) {
            showNotification('Transaction removed');
            refreshData();
        }
    } catch (err) {
        showNotification('Failed to delete', 'error');
    }
}

// Helper Functions
function formatCurrency(num) {
    return 'Rs. ' + parseFloat(num).toLocaleString('en-IN', { 
        minimumFractionDigits: 2,
        maximumFractionDigits: 2 
    });
}

function formatDate(dateStr) {
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return new Date(dateStr).toLocaleDateString(undefined, options);
}

function refreshData() {
    fetchStats();
    fetchTransactions();
}

function showNotification(message, type = 'info') {
    const container = document.getElementById('notification-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    // Quick and dirty toast styling
    Object.assign(toast.style, {
        padding: '1rem',
        marginBottom: '0.5rem',
        borderRadius: '8px',
        backgroundColor: type === 'error' ? '#f87171' : '#4ade80',
        color: 'white',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        animation: 'slideIn 0.3s ease-out'
    });

    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}
