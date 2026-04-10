-- Expense Tracker Pro Seed Data
USE expense_tracker;

-- Insert default categories
INSERT IGNORE INTO categories (name, type, icon) VALUES 
('Salary', 'income', '💰'),
('Freelanding', 'income', '💻'),
('Investment', 'income', '📈'),
('Food & Drinks', 'expense', '🍔'),
('Rent', 'expense', '🏠'),
('Utilities', 'expense', '💡'),
('Transport', 'expense', '🚗'),
('Entertainment', 'expense', '🎬'),
('Shopping', 'expense', '🛍️'),
('Health', 'expense', '🏥');

-- Insert some dummy transactions
INSERT INTO transactions (category_id, amount, description, date) VALUES
(1, 5000.00, 'Monthly Salary', '2024-03-01'),
(4, 25.50, 'Lunch at Cafe', '2024-03-02'),
(5, 1200.00, 'March Rent', '2024-03-03'),
(7, 45.00, 'Gas refill', '2024-03-04'),
(9, 150.00, 'New shoes', '2024-03-05');
