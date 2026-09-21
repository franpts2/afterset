# Afterset - Live Music Diary

[![CI](https://github.com/franpts2/afterset/actions/workflows/ci.yml/badge.svg)](https://github.com/franpts2/afterset/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

<div align="left">
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
    <img src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare"/>
    <img src="https://img.shields.io/badge/D1-F48120?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare D1"/>
    <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"/>
</div>

## About

Afterset is a private live-music diary for preserving concerts, festivals, artists, venues, notes, and the people connected to each memory. The long-term product adds media organization and optional social sharing without making public participation a requirement.

## Current Status

Afterset is an early foundation preview, not a complete diary application. The current build includes the application shell, authentication infrastructure, protected placeholder routes, and the first D1 schema. Diary CRUD, media uploads, festival scheduling, and social features remain planned.

The complete product scope and architectural decisions are maintained in [PRODUCT_SPECIFICATION.md](PRODUCT_SPECIFICATION.md).

## Implemented Features

- Responsive application shell with desktop and mobile navigation
- Home preview with clearly labelled mock event and memory data
- Google OAuth support through Better Auth when provider credentials are configured
- Session controls and guarded private routes
- Hono Worker API with health, provider-discovery, and authentication routes
- Drizzle schema for accounts, profiles, artists, venues, events, and private entries
- Unit, D1 integration, and desktop/mobile Playwright tests

## Technical Implementation

**Stack**

- React 19, React Router, TypeScript, Vite
- Tailwind CSS 4 and reusable UI components
- Cloudflare Workers, Static Assets, and D1
- Hono, Better Auth, Drizzle ORM, Zod, and TanStack Query
- Vitest and Playwright

```text
React application
       |
Cloudflare Worker (Hono + Better Auth)
       |
Cloudflare D1 (Drizzle schema and migrations)
```

## Setup

### Prerequisites

- Node.js 22.12+
- pnpm 12.3.4

### Quick Start

```bash
corepack enable
pnpm install
cp .env.example .dev.vars
pnpm db:migrate:local
pnpm dev
```

Replace the values in `.dev.vars` before testing Google sign-in. Configure this local callback in Google Cloud:

```text
http://localhost:5173/api/auth/callback/google
```

## Commands

| Command                 | Purpose                                     |
| ----------------------- | ------------------------------------------- |
| `pnpm dev`              | Start the local application and Worker      |
| `pnpm build`            | Create a production build                   |
| `pnpm lint`             | Run ESLint                                  |
| `pnpm format:check`     | Check formatting                            |
| `pnpm typecheck`        | Generate binding types and check TypeScript |
| `pnpm test`             | Run Worker and D1 tests                     |
| `pnpm test:e2e`         | Run browser tests                           |
| `pnpm db:generate`      | Generate a Drizzle migration                |
| `pnpm db:migrate:local` | Apply migrations to local D1                |

Install Chromium once before running browser tests:

```bash
pnpm exec playwright install chromium
```

## Project Structure

```text
src/app/              React shell, routes, and session UI
src/components/ui/    Shared interface components
src/db/               Drizzle schema and database client
src/shared/           Shared validation contracts
src/worker/           Hono API and Better Auth configuration
drizzle/              Versioned D1 migrations
tests/unit/            Worker and database tests
tests/e2e/             Playwright browser tests
```

## Deployment

Preview and production commands are available in `package.json`. Before deploying a fork, replace the Cloudflare account and D1 identifiers in `wrangler.jsonc`, apply the matching remote migration, and configure the authentication secrets with Wrangler.

## License

[MIT](LICENSE)
