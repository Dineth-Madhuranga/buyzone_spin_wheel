# BuyZone — Spin to Win 🎡

A high-conversion Spin to Win promotional web app built with React + Vite + Tailwind CSS.

## Features
- **Weighted probability engine** — 50/50 Win/Loss with pre-determined outcome logic
- **Animated SVG wheel** — 6 segments with `cubic-bezier` deceleration
- **Canvas Confetti** — fires on every win
- **Result Modal** — distinct green/red theming per outcome
- **Private Admin Panel** — hidden analytics dashboard (Shift+A or click the invisible dot)
- **localStorage persistence** — spin stats survive page refreshes

## Tech Stack
- React 18 + Vite 5
- Tailwind CSS 3
- canvas-confetti
- LocalStorage API

## Local Development

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm install -g vercel
npm run build
vercel --prod
```

### Option 2 — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your repo
4. Framework: **Vite** (auto-detected)
5. Build command: `npm run build`
6. Output directory: `dist`
7. Click **Deploy** ✅

## Admin Panel
- **Keyboard**: `Shift + A` anywhere on the page
- **Mouse**: Click the near-invisible `·` dot at the bottom of the page
- Tracks: Total Spins, Total Wins, Total Losses, Win Rate, recent spin history
- Reset button clears all localStorage data

## Probability Engine
```
R = random(0–100)
R ≤ 40 → WIN  (green segment)
R > 40 → LOSS (red segment)

Total Rotation = currentRotation + (extraSpins × 360) + correction
```
The wheel always spins to the pre-determined segment — physics never overrule the outcome.
