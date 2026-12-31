# Sports Hub

A scalable sports platform foundation built with Next.js App Router, React, TypeScript, and Tailwind CSS. This is a structural foundation and does not include sports product UI or API integrations.

## Requirements

- Node.js 20.9 or newer
- npm

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000 to view the starter route.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates an optimized production build.
- `npm run start` serves the production build.
- `npm run lint` checks source files with ESLint.
- `npm run typecheck` runs TypeScript without emitting files.

## Architecture

- `src/app` contains App Router routes, layouts, error boundaries, and providers.
- `src/components` contains reusable UI grouped by responsibility.
- `src/features` holds sport and domain feature modules.
- `src/services/api` is reserved for API clients by sport. No API integration is configured.
- `src/lib`, `src/hooks`, `src/store`, `src/types`, and `src/schemas` hold shared foundations.
- `src/data` is for app-owned static data.
- `public` contains static image, icon, and font asset directories.

## UI components

shadcn/ui is configured through `components.json`. Add components as needed with `npx shadcn@latest add <component>`. Radix primitives are installed as required by selected components.

## Environment

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to the deployed canonical origin.
