# HelpdeskOS — Frontend

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite)](https://vitejs.dev/)

A modern, TypeScript-based IT helpdesk ticket management frontend. Built with React 19, Vite 8, and Tailwind CSS.

> **Original Creator:** [XJMaine](https://github.com/xjmaine)
>
> If you use or modify this software, you must retain the above attribution and the copyright notice in all copies or substantial portions of the Software (see [LICENSE](LICENSE)).

## Tech Stack

| Layer | Technology |
| ----- | ---------- |
| UI | React 19, React Router 7 |
| Styling | Tailwind CSS 3, Lucide icons |
| Forms | react-hook-form + Zod 4 |
| State | Zustand 5 |
| Charts | Recharts 3 |
| HTTP | Axios, STOMP over WebSocket |
| Build | Vite 8 |
| Linting | ESLint 10 (flat config) |
| Testing | Vitest 4 + Testing Library |

## Prerequisites

- Node.js >= 20
- npm >= 10 (or pnpm / yarn)

## Getting Started

```bash
# Clone the repo
git clone https://github.com/xjmaine/helpdeskos-frontend.git
cd helpdeskos-frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

The app runs at `http://localhost:3000`.

### Environment Variables

Copy the example file and adjust as needed:

```bash
cp .env.example .env
```

| Variable | Description | Default |
| -------- | ----------- | ------- |
| `VITE_API_BASE_URL` | Backend API base URL (proxied in dev) | `/api/v1` |
| `VITE_WS_URL` | WebSocket broker URL (proxied in dev) | `ws://localhost:3000/ws` |

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check (`tsc -b`) + production build |
| `npm run preview` | Preview production build |
| `npm run lint` | Lint all source files with ESLint |
| `npm test` | Run unit tests once |
| `npm run test:watch` | Run tests in watch mode |

## Project Structure

```
src/
├── global/            # Shared across features
│   ├── api/           # Axios instance & endpoint constants
│   ├── components/    # Reusable UI primitives (Button, Input, Table, etc.)
│   ├── constants/     # Enums, role labels, route paths
│   ├── hooks/         # Shared React hooks
│   ├── layouts/       # DashboardLayout, AuthLayout, Topbar, Sidebar
│   ├── store/         # Zustand stores (auth, notification)
│   ├── types/         # TypeScript type definitions
│   └── utils/         # Date, token, formatting utilities
├── auth/              # Login, register, password reset, email verification
├── user/              # Profile, sessions, user management (admin)
├── ticket/            # Ticket CRUD, filters, detail view
├── notification/      # In-app notification panel, preferences, history
├── dashboard/         # Role-based dashboards (staff, expert, manager)
├── landing/           # Public marketing landing page
├── assignment/        # Auto-assignment rule configuration
└── escalation/        # Escalation review and resolution
```

The app follows a **feature-based** architecture. Each feature is self-contained with its own `api/`, `components/`, and `pages/` subdirectories. Shared code lives in `src/global/`.

Path aliases use `@` as a shorthand for `src/` (e.g., `import { Button } from '@/global/components/Button'`).

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode during development
npm run test:watch
```

Tests use Vitest with jsdom and Testing Library. Test files co-locate next to their source files as `*.test.ts` or `*.test.tsx`.

## Architecture

- **Auth:** JWT access + refresh token rotation. Tokens stored in memory (access) and httpOnly cookie (refresh). Axios interceptor handles automatic refresh on 401.
- **Real-time:** WebSocket (STOMP) connection for live notifications and ticket updates.
- **Responsive:** Mobile-first design using Tailwind breakpoints (`sm:`, `md:`, `lg:`). Sidebar collapses to an overlay on screens < 1024px.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

**Attribution requirement:** Any use, modification, or distribution of this software must retain the original copyright notice and credit to [XJMaine](https://github.com/xjmaine) as the original creator.
