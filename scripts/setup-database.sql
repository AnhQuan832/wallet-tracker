-- Create expenses table with better error handling
CREATE TABLE IF NOT EXISTS public.expenses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  amount DECIMAL(10,2) NOT NULL CHECK (amount >= 0),
  category TEXT NOT NULL CHECK (category != ''),
  description TEXT NOT NULL CHECK (description != ''),
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_expenses_date ON public.expenses(date DESC);
CREATE INDEX IF NOT EXISTS idx_expenses_category ON public.expenses(category);
CREATE INDEX IF NOT EXISTS idx_expenses_created_at ON public.expenses(created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows all operations for now
-- (You can make this more restrictive later with user authentication)
DROP POLICY IF EXISTS "Allow all operations" ON public.expenses;
CREATE POLICY "Allow all operations" ON public.expenses
  FOR ALL USING (true) WITH CHECK (true);

-- Insert some sample data to test the setup
INSERT INTO public.expenses (amount, category, description, date) VALUES
  (12.50, 'food', 'Lunch at cafe', CURRENT_DATE - INTERVAL '1 day'),
  (45.00, 'transport', 'Gas for car', CURRENT_DATE - INTERVAL '2 days'),
  (89.99, 'shopping', 'New shoes', CURRENT_DATE - INTERVAL '3 days'),
  (150.00, 'bills', 'Electricity bill', CURRENT_DATE - INTERVAL '5 days'),
  (25.00, 'entertainment', 'Movie tickets', CURRENT_DATE - INTERVAL '7 days')
ON CONFLICT (id) DO NOTHING;

-- Verify the table was created successfully
SELECT 'Database setup completed successfully!' as status;
SELECT COUNT(*) as sample_records FROM public.expenses;
