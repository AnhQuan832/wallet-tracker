-- Add a new column for full datetime if it doesn't exist
ALTER TABLE public.expenses 
ADD COLUMN IF NOT EXISTS expense_datetime TIMESTAMP WITH TIME ZONE;

-- Update existing records to use created_at as expense_datetime if null
UPDATE public.expenses 
SET expense_datetime = created_at 
WHERE expense_datetime IS NULL;

-- For future records, we'll set expense_datetime when inserting
-- Let's also add an index for better performance on datetime queries
CREATE INDEX IF NOT EXISTS idx_expenses_datetime ON public.expenses(expense_datetime DESC);

-- Add some sample data with different times for testing
INSERT INTO public.expenses (amount, category, description, date, expense_datetime) VALUES
  (8.50, 'food', 'Morning coffee', CURRENT_DATE, CURRENT_DATE + INTERVAL '8 hours 30 minutes'),
  (15.75, 'food', 'Lunch sandwich', CURRENT_DATE, CURRENT_DATE + INTERVAL '12 hours 45 minutes'),
  (32.00, 'transport', 'Uber ride', CURRENT_DATE, CURRENT_DATE + INTERVAL '18 hours 15 minutes'),
  (5.99, 'food', 'Evening snack', CURRENT_DATE, CURRENT_DATE + INTERVAL '20 hours 30 minutes'),
  (25.00, 'entertainment', 'Movie ticket', CURRENT_DATE - INTERVAL '1 day', CURRENT_DATE - INTERVAL '1 day' + INTERVAL '19 hours'),
  (12.50, 'food', 'Breakfast', CURRENT_DATE - INTERVAL '2 days', CURRENT_DATE - INTERVAL '2 days' + INTERVAL '9 hours')
ON CONFLICT (id) DO NOTHING;

SELECT 'Database updated with time support!' as status;
