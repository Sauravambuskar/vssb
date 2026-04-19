# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### ViaSetu (`artifacts/viasetu`)
- **Type**: Expo (React Native) mobile app
- **Preview**: `/` (root path)
- **Tech**: Expo Router, NativeWind-inspired styling, Reanimated, Zustand-like context
- **Auth**: Phone OTP login (demo OTP: 123456)
- **Storage**: AsyncStorage for all persistence
- **Features**:
  - Phone OTP auth flow
  - Home dashboard with quick actions
  - Multi-step booking flow (pincode → package → address → courier → review → payment)
  - Courier comparison with 5 mock courier options (Delhivery, Blue Dart, DTDC, Shadowfax, Ekart)
  - Payment screen (Razorpay-ready, currently mock)
  - Order tracking with timeline
  - Order history
  - Profile management
  - Dark/Light mode support
  - Skeleton loaders, empty states, haptic feedback

### API Server (`artifacts/api-server`)
- **Type**: Express API
- **Preview**: `/api`
