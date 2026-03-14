import { type NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"
import { parseExpenseMessage, getHelpMessage } from "@/lib/telegram-expense-parser"

const TELEGRAM_API = "https://api.telegram.org"

async function sendTelegramMessage(chatId: number, text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN
  if (!token) return
  await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
  })
}

export async function POST(request: NextRequest) {
  if (!process.env.TELEGRAM_BOT_TOKEN) {
    return NextResponse.json({ error: "Telegram bot not configured" }, { status: 503 })
  }

  try {
    const update = await request.json() as {
      message?: { chat: { id: number }; text?: string }
      edited_message?: { chat: { id: number }; text?: string }
    }

    const message = update.message ?? update.edited_message
    if (!message?.text) {
      return NextResponse.json({ ok: true })
    }

    const chatId = message.chat.id
    const text = message.text.trim()

    // Help command
    if (/^\/(start|help)$/i.test(text)) {
      await sendTelegramMessage(chatId, getHelpMessage())
      return NextResponse.json({ ok: true })
    }

    const parsed = parseExpenseMessage(text)
    if ("error" in parsed) {
      await sendTelegramMessage(chatId, `❌ ${parsed.error}\n\n${getHelpMessage()}`)
      return NextResponse.json({ ok: true })
    }

    const now = new Date()
    const newExpense = {
      amount: parsed.amount,
      category: parsed.category,
      description: parsed.description,
      date: now.toISOString().split("T")[0],
      expense_datetime: now.toISOString(),
    }

    const { data, error } = await supabase
      .from("expenses")
      .insert([newExpense])
      .select()
      .single()

    if (error) {
      console.error("Supabase error:", error)
      await sendTelegramMessage(chatId, `❌ Failed to save: ${error.message}`)
      return NextResponse.json({ ok: true })
    }

    await sendTelegramMessage(
      chatId,
      `✅ Saved: <b>${parsed.amount}</b> ${parsed.category} — ${parsed.description}`
    )
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Telegram webhook error:", err)
    return NextResponse.json({ error: "Internal error" }, { status: 500 })
  }
}

// Telegram may send GET to verify URL; respond with 200 so webhook can be set
export async function GET() {
  return NextResponse.json({
    message: "Telegram expense webhook",
    status: "active",
    usage: "POST updates here. Set this URL as your bot webhook with setWebhook.",
  })
}
