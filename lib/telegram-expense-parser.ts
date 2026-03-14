const VALID_CATEGORIES = [
  "food",
  "transport",
  "shopping",
  "bills",
  "entertainment",
  "health",
  "education",
  "other",
] as const

export type ParsedExpense = {
  amount: number
  category: string
  description: string
}

/**
 * Parse a Telegram message into an expense.
 * Format: <amount> <category> [description...]
 * Examples:
 *   "50 food lunch" -> { amount: 50, category: "food", description: "lunch" }
 *   "10.5 transport uber" -> { amount: 10.5, category: "transport", description: "uber" }
 *   "100 shopping" -> { amount: 100, category: "shopping", description: "Shopping" }
 */
export function parseExpenseMessage(text: string): ParsedExpense | { error: string } {
  const trimmed = text.trim()
  if (!trimmed) {
    return { error: "Empty message" }
  }

  const parts = trimmed.split(/\s+/)
  if (parts.length < 2) {
    return { error: "Use: amount category [description]. Example: 50 food lunch" }
  }

  const amount = Number.parseFloat(parts[0])
  if (Number.isNaN(amount) || amount <= 0) {
    return { error: "First word must be a positive number (amount)" }
  }

  const category = parts[1].toLowerCase()
  if (!VALID_CATEGORIES.includes(category as (typeof VALID_CATEGORIES)[number])) {
    return {
      error: `Category must be one of: ${VALID_CATEGORIES.join(", ")}`,
    }
  }

  const description = parts.length > 2 ? parts.slice(2).join(" ").trim() : category

  return { amount, category, description }
}

export function getHelpMessage(): string {
  return [
    "Send an expense in this format:",
    "  amount category [description]",
    "",
    "Examples:",
    "  50 food lunch",
    "  10.5 transport uber",
    "  100 shopping groceries",
    "",
    `Categories: ${VALID_CATEGORIES.join(", ")}`,
  ].join("\n")
}
