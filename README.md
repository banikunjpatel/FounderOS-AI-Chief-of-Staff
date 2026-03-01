# FounderOS — AI Chief of Staff

> **Clarity. Capital. Execution.**

FounderOS is an AI-powered founder operating system built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. It gives solo founders a single dashboard to surface strategy, financial insights, and investor-ready summaries — all driven by an AI Strategy Agent.

---

## Features

| Tab | Status | Description |
|-----|--------|-------------|
| **Strategic Planning** | ✅ Live | Describe your startup idea and get AI-generated strategy, risks, competitive analysis, and next steps |
| **Financial Pulse** | 🔜 Coming Soon | Revenue model projections, burn rate, and funding milestone tracking |
| **Executive Brief** | 🔜 Coming Soon | Auto-generated one-page investor-ready summary |

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI Backend:** Strategy Agent (Flask/Python) via REST API

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- A running instance of the FounderOS Strategy Agent

### Installation

```bash
# Clone the repository
git clone https://github.com/banikunjpatel/FounderOS-AI-Chief-of-Staff.git
cd FounderOS-AI-Chief-of-Staff

# Install dependencies
npm install
```

### Environment Setup

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_STRATEGY_AGENT_URL=http://localhost:5001
```

> Point `NEXT_PUBLIC_STRATEGY_AGENT_URL` at your deployed Strategy Agent endpoint.

### Development

```bash
npm run dev
# App runs on http://localhost:3001
```

### Production Build

```bash
npm run build
npm run start
```

---

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Dashboard root — owns global state
│   └── globals.css         # Tailwind base styles
├── components/
│   ├── Sidebar.tsx         # Tab navigation sidebar
│   └── tabs/
│       ├── StrategicPlanning.tsx  # Tab 1 — AI strategy analysis
│       ├── FinancialPulse.tsx     # Tab 2 — Financial insights (soon)
│       └── ExecutiveBrief.tsx     # Tab 3 — Investor brief (soon)
├── lib/
│   └── strategyApi.ts      # Isolated API layer for Strategy Agent
├── types/
│   └── strategy.ts         # TypeScript interfaces for strategy data
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## Architecture

```
┌────────────────────────────┐
│   Next.js Frontend (3001)  │
│  ┌──────────┐  ┌─────────┐ │
│  │ Sidebar  │  │  Tabs   │ │
│  └──────────┘  └────┬────┘ │
│                     │      │
│              strategyApi.ts│
└─────────────────────┼──────┘
                      │ POST /generate
         ┌────────────▼────────────┐
         │  Strategy Agent (Flask) │
         │  + Deploy AI LLM        │
         └─────────────────────────┘
```

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m 'feat: add your feature'`
4. Push to branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## License

MIT © FounderOS
