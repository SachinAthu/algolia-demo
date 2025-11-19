# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Firebase + Algolia demo application built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS. The application showcases searching, filtering, sorting, and pagination capabilities using Firebase as the backend and Algolia for search functionality.

**Key Technologies:**
- Next.js 16 with React 19 and TypeScript
- Tailwind CSS v4 for styling
- Firebase (Client & Admin SDK) + Firebase Functions
- Algolia Search with React InstantSearch
- TanStack Query (React Query) for data fetching
- TanStack Table for data tables
- shadcn/ui components (New York style)
- Lucide React icons
- React Day Picker & date-fns for date handling
- Sonner for toast notifications

## Common Commands

### Development
```bash
npm run dev      # Start development server on http://localhost:3000
npm run build    # Build production bundle
npm start        # Start production server
npm run lint     # Run ESLint
```

### Firebase Emulator
Start the Firebase emulator suite for local development:
```bash
firebase emulators:start
```
In development mode, Firebase Functions connect to the local emulator on `localhost:5001`. Ensure the Firebase emulator is running when testing functions locally.

## Architecture

### Firebase Integration

The project uses a dual Firebase setup:

1. **Client-side Firebase** (`src/lib/firebase-client.ts`):
   - Used in browser/client components
   - Initializes Firebase App, Auth, Firestore, and Functions
   - Configured via `NEXT_PUBLIC_FIREBASE_*` environment variables
   - Automatically connects to Functions emulator in development mode

2. **Server-side Firebase Admin** (`src/lib/firebase-admin.ts`):
   - Used in API routes and server components
   - Configured via `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY` environment variables
   - Provides access to Admin Auth and Firestore

3. **Firebase Functions** (`functions/` directory):
   - Cloud Functions for Firebase
   - Separate package.json and dependencies
   - Uses TypeScript

### Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout with providers and fonts
│   ├── page.tsx             # Homepage
│   └── api/
│       ├── import-data/     # Data import endpoint
│       ├── get-sales/       # Get sales data endpoint
│       └── update-sales/    # Update sales data endpoint
├── components/
│   └── ui/                  # shadcn/ui components
│       └── button.tsx
├── lib/
│   ├── firebase-client.ts   # Client-side Firebase initialization
│   ├── firebase-admin.ts    # Server-side Firebase Admin initialization
│   ├── types.ts             # Shared TypeScript types
│   ├── utils.ts             # Utility functions (cn helper)
│   └── providers/
│       ├── query-provider.tsx    # TanStack Query provider
│       └── get-query-client.ts   # Query client factory
functions/
├── src/                     # Firebase Functions source
└── lib/                     # Compiled Firebase Functions
```

### State Management & Data Fetching

**TanStack Query** is used for server state management:
- Query client configured in `src/lib/providers/get-query-client.ts`
- Provider wraps the app in `src/app/layout.tsx`
- Includes React Query Devtools in development

### Environment Configuration

Required environment variables (in `.env.local`):

**Website:**
- `NEXT_PUBLIC_WEBSITE_URL` - Base URL (e.g., `http://localhost:3000`)

**Firebase Client (Public):**
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`
- `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` (optional)

**Firebase Admin (Server-side):**
- `FIREBASE_CLIENT_EMAIL` - Service account email
- `FIREBASE_PRIVATE_KEY` - Service account private key (with `\n` escaped newlines)

### Path Aliases

TypeScript is configured with path alias `@/*` pointing to `./src/*` for cleaner imports.

shadcn/ui configuration (`components.json`):
- `@/components` → `src/components`
- `@/lib` → `src/lib`
- `@/ui` → `src/components/ui`
- `@/hooks` → `src/hooks`
- `@/utils` → `src/lib/utils`

### Styling

**Tailwind CSS v4** with the following configuration:
- Base color: Neutral
- CSS variables: Enabled
- Icon library: Lucide React
- Style variant: New York (shadcn/ui)
- Custom font variables: `--font-geist-sans`, `--font-geist-mono`
- Animation utilities: tw-animate-css

### Component Library

**shadcn/ui** is configured for component management:
- Style: New York
- React Server Components: Enabled
- TypeScript: Enabled
- CSS location: `src/app/globals.css`

Add components using:
```bash
npx shadcn@latest add <component-name>
```
