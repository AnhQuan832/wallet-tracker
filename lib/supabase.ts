import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      expenses: {
        Row: {
          id: string
          amount: number
          category: string
          description: string
          date: string
          expense_datetime: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          amount: number
          category: string
          description: string
          date: string
          expense_datetime?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          amount?: number
          category?: string
          description?: string
          date?: string
          expense_datetime?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
