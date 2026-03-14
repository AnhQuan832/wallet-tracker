-- Add the expense_datetime column if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'expenses' 
        AND column_name = 'expense_datetime'
        AND table_schema = 'public'
    ) THEN
        -- Add the new column
        ALTER TABLE public.expenses 
        ADD COLUMN expense_datetime TIMESTAMP WITH TIME ZONE;
        
        -- Update existing records to use created_at as expense_datetime
        UPDATE public.expenses 
        SET expense_datetime = created_at 
        WHERE expense_datetime IS NULL;
        
        -- Add index for better performance
        CREATE INDEX IF NOT EXISTS idx_expenses_datetime ON public.expenses(expense_datetime DESC);
        
        RAISE NOTICE 'Added expense_datetime column and updated existing records';
    ELSE
        RAISE NOTICE 'expense_datetime column already exists';
    END IF;
END $$;

-- Add some sample data with different times for testing (only if table is mostly empty)
DO $$
BEGIN
    IF (SELECT COUNT(*) FROM public.expenses) < 10 THEN
        INSERT INTO public.expenses (amount, category, description, date, expense_datetime) VALUES
          (8.50, 'food', 'Morning coffee', CURRENT_DATE, CURRENT_DATE + INTERVAL '8 hours 30 minutes'),
          (15.75, 'food', 'Lunch sandwich', CURRENT_DATE, CURRENT_DATE + INTERVAL '12 hours 45 minutes'),
          (32.00, 'transport', 'Uber ride', CURRENT_DATE, CURRENT_DATE + INTERVAL '18 hours 15 minutes'),
          (5.99, 'food', 'Evening snack', CURRENT_DATE, CURRENT_DATE + INTERVAL '20 hours 30 minutes'),
          (25.00, 'entertainment', 'Movie ticket', CURRENT_DATE - INTERVAL '1 day', CURRENT_DATE - INTERVAL '1 day' + INTERVAL '19 hours'),
          (12.50, 'food', 'Breakfast', CURRENT_DATE - INTERVAL '2 days', CURRENT_DATE - INTERVAL '2 days' + INTERVAL '9 hours')
        ON CONFLICT (id) DO NOTHING;
        
        RAISE NOTICE 'Added sample data with timestamps';
    END IF;
END $$;

SELECT 'Migration completed successfully!' as status;
