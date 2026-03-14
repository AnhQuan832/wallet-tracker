import { type NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate the incoming data
    const { amount, category, description, date, expense_datetime, webhook_token } = body

    // Simple webhook authentication (you should use a strong token in production)
    const expectedToken = process.env.WEBHOOK_SECRET_TOKEN || "your-secret-token-here"
    if (webhook_token !== expectedToken) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Validate required fields
    if (!amount || !category || !description) {
      return NextResponse.json({ error: "Missing required fields: amount, category, description" }, { status: 400 })
    }

    // Validate amount is a number
    const parsedAmount = Number.parseFloat(amount)
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 })
    }

    // Validate category
    const validCategories = ["food", "transport", "shopping", "bills", "entertainment", "health", "education", "other"]
    if (!validCategories.includes(category)) {
      return NextResponse.json({ error: "Invalid category" }, { status: 400 })
    }

    // Create the expense object
    const newExpense = {
      amount: parsedAmount,
      category,
      description,
      date: date || new Date().toISOString().split("T")[0], // Use provided date or today
      expense_datetime: expense_datetime || new Date().toISOString(), // Use provided datetime or now
    }

    // Insert into Supabase
    const { data, error } = await supabase.from("expenses").insert([newExpense]).select().single()

    if (error) {
      console.error("Supabase error:", error)
      return NextResponse.json({ error: "Failed to create expense", details: error.message }, { status: 500 })
    }

    return NextResponse.json(
      {
        success: true,
        message: "Expense added successfully!",
        expense: data,
      },
      { status: 201 },
    )
  } catch (error: any) {
    console.error("Webhook error:", error)
    return NextResponse.json({ error: "Internal server error", details: error.message }, { status: 500 })
  }
}

// Optional: GET endpoint to test the webhook
export async function GET() {
  return NextResponse.json({
    message: "Expense Tracker Webhook",
    status: "active",
    endpoints: {
      POST: "/api/expenses/webhook",
    },
    requiredFields: ["amount", "category", "description", "webhook_token"],
    optionalFields: ["date", "expense_datetime"],
    categories: ["food", "transport", "shopping", "bills", "entertainment", "health", "education", "other"],
  })
}
