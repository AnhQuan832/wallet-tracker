#!/usr/bin/env node
/**
 * Set Telegram webhook to your public API URL.
 * Run: node scripts/set-telegram-webhook.mjs <YOUR_PUBLIC_URL>
 * Example: node scripts/set-telegram-webhook.mjs https://your-app.vercel.app
 *
 * For local dev, use ngrok: ngrok http 3000
 * Then: node scripts/set-telegram-webhook.mjs https://abc123.ngrok.io
 */

import { readFileSync } from "fs"
import { resolve, dirname } from "path"
import { fileURLToPath } from "url"

// Load .env from project root if TELEGRAM_BOT_TOKEN not set
if (!process.env.TELEGRAM_BOT_TOKEN) {
  try {
    const root = resolve(dirname(fileURLToPath(import.meta.url)), "..")
    const env = readFileSync(resolve(root, ".env"), "utf8")
    for (const line of env.split("\n")) {
      const m = line.match(/^TELEGRAM_BOT_TOKEN=(.+)$/)
      if (m) {
        process.env.TELEGRAM_BOT_TOKEN = m[1].trim().replace(/^["']|["']$/g, "")
        break
      }
    }
  } catch (_) {}
}

const token = process.env.TELEGRAM_BOT_TOKEN
const baseUrl = process.argv[2]

if (!token) {
  console.error("Set TELEGRAM_BOT_TOKEN in .env (get token from @BotFather on Telegram)")
  process.exit(1)
}
if (!baseUrl) {
  console.error("Usage: node scripts/set-telegram-webhook.mjs <YOUR_PUBLIC_URL>")
  console.error("Example: node scripts/set-telegram-webhook.mjs https://your-app.vercel.app")
  process.exit(1)
}

const webhookUrl = `${baseUrl.replace(/\/$/, "")}/api/telegram/webhook`
console.log("Setting webhook to:", webhookUrl)

const res = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ url: webhookUrl }),
})
const data = await res.json()

if (!data.ok) {
  console.error("Failed:", data.description)
  process.exit(1)
}
console.log("Webhook set successfully. Send a message to your bot to log an expense.")
