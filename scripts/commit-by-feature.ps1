# Commit wallet-tracker changes by feature (conventional commits)
# Run from repo root: .\scripts\commit-by-feature.ps1

Set-Location $PSScriptRoot\..

# 1. Project configuration and dependencies
git add .gitignore package.json package-lock.json pnpm-lock.yaml tsconfig.json next.config.mjs postcss.config.mjs components.json
git commit -m "chore: add project configuration and dependencies

- Next.js 15, React 19, TypeScript
- Tailwind CSS 4, PostCSS
- shadcn/ui components.json
- pnpm and npm lockfiles"

# 2. Global styles
git add styles/ app/globals.css
git commit -m "style: add global styles and Tailwind base

- styles/globals.css
- app/globals.css for Next.js"

# 3. UI components and hooks
git add components/ hooks/
git commit -m "feat: add UI component library and hooks

- shadcn/ui components (button, card, form, etc.)
- theme-provider, database-status, time-picker
- use-mobile, use-toast hooks"

# 4. Lib utilities and Supabase
git add lib/
git commit -m "feat: add Supabase client and shared utilities

- Supabase client (lib/supabase.ts)
- telegram-expense-parser, utils"

# 5. Public assets
git add public/
git commit -m "chore: add public assets and placeholders

- placeholder images and logos"

# 6. App layout and pages
git add app/layout.tsx app/page.tsx app/integrations/
git commit -m "feat: add app layout and pages

- Root layout with fonts and analytics
- Home page, integrations page"

# 7. API routes and webhooks
git add app/api/
git commit -m "feat: add webhook API routes

- Expenses webhook (app/api/expenses/webhook)
- Telegram webhook (app/api/telegram/webhook)"

# 8. Database and setup scripts (include this script)
git add scripts/
git commit -m "chore: add database and deployment scripts

- SQL: setup, expenses table, datetime columns
- set-telegram-webhook.mjs for Telegram bot"

Write-Host "Done. All changes committed by feature."
