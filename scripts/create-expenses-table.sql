-- Create expenses table
CREATE TABLE IF NOT EXISTS expenses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL,
  category TEXT NOT NULL,
  description TEXT NOT NULL,
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create an index on date for faster queries
CREATE INDEX IF NOT EXISTS idx_expenses_date ON expenses(date);

-- Create an index on category for faster filtering
CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses(category);

-- Enable Row Level Security (optional, for future user authentication)
ALTER TABLE expenses ENABLE ROW LEVEL SECURITY;

-- For now, allow all operations (you can add user-specific policies later)
CREATE POLICY IF NOT EXISTS "Allow all operations" ON expenses
  FOR ALL USING (true);
