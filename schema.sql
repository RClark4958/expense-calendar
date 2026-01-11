-- Expense Calendar D1 Database Schema

-- Expenses table
CREATE TABLE IF NOT EXISTS expenses (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    amount REAL NOT NULL,
    category TEXT NOT NULL CHECK(category IN ('monthlyRequired', 'monthlyElective', 'annual', 'quarterly', 'semiannual')),
    day INTEGER CHECK(day >= 1 AND day <= 31),
    next_payment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_category ON expenses(category);
CREATE INDEX IF NOT EXISTS idx_day ON expenses(day);
CREATE INDEX IF NOT EXISTS idx_next_payment ON expenses(next_payment);

-- Trigger to update updated_at timestamp
CREATE TRIGGER IF NOT EXISTS update_expense_timestamp
AFTER UPDATE ON expenses
BEGIN
    UPDATE expenses SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
END;
