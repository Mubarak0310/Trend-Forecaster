# Social Media Trend Prediction System

## Overview

A full-stack "Command Center" for tracking and predicting social media trends. Features a deep violet / dark slate glassmorphism UI with real-time data, ML-based trend scoring, sentiment analysis, and 24-hour historical analytics.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM (available but not used — data is simulated)
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Frontend**: React + Vite + Tailwind CSS
- **Charts**: Recharts (sparklines + line charts)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/              # Express API server
│   │   └── src/
│   │       ├── lib/
│   │       │   ├── trendData.ts  # Simulated social media dataset (15 hashtags)
│   │       │   ├── mlEngine.ts   # Time-series prediction (moving avg + linear regression)
│   │       │   └── sentiment.ts  # Keyword-based sentiment analysis
│   │       └── routes/
│   │           └── trends.ts     # All trend API endpoints
│   └── trend-dashboard/         # React + Vite frontend (preview path: /)
│       └── src/
│           ├── pages/
│           │   ├── dashboard.tsx  # Live Monitoring view
│           │   ├── reports.tsx    # Historical Reports view
│           │   └── settings.tsx   # Settings view
│           ├── components/
│           │   ├── layout/        # Sidebar + main layout
│           │   ├── charts/        # Sparkline + history chart components
│           │   └── ui/            # Stat cards and UI primitives
│           └── index.css          # Dark violet glassmorphism theme
├── lib/
│   ├── api-spec/openapi.yaml     # OpenAPI 3.1 spec (source of truth)
│   ├── api-client-react/         # Generated React Query hooks
│   └── api-zod/                  # Generated Zod schemas
```

## API Endpoints

- `GET /api/trends/top` — Top trending hashtags with engagement + sparklines
- `GET /api/trends/predicted` — Predicted viral topics with probability scores
- `GET /api/trends/engagement` — Platform-wide engagement metrics
- `GET /api/trends/hashtag/:tag/history` — 24-hour temporal data for a specific hashtag
- `GET /api/trends/ranked` — All hashtags ranked by Trend Probability Score

## ML Engine

- **Moving Averages**: Window-based smoothing over 3/6/12-hour windows
- **Linear Regression**: Slope + R² analysis to detect momentum and consistency
- **Trend Score (0–100)**: Composite of growth ratio, momentum, and consistency
- **Viral Probability**: Weighted combination of trend score, sentiment, and growth
- **Sentiment Analysis**: Keyword-based positive/negative/neutral classification

## Theme

Dark command center aesthetic:
- Background: Near-black (`#0a0a15` style)
- Primary accent: Violet `#8b5cf6`
- Cards: Glassmorphism with backdrop blur and `rgba(255,255,255,0.05)` backgrounds
- Neon glow effects on active elements

## Root Scripts

- `pnpm run build` — runs typecheck then builds all packages
- `pnpm run typecheck` — runs `tsc --build` using project references
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API client from OpenAPI spec
