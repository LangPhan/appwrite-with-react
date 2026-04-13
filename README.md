# Idea Pulse

A React + TypeScript app for submitting and viewing ideas with Appwrite.

The app uses:

- Appwrite Web SDK for auth and table operations
- TanStack Query for server state, caching, and mutations
- A service + hook architecture (`services` for API calls, `hooks` for UI-facing data logic)
- A styled UI with a top navbar showing current user state and logout action

## Features

- Email/password login and registration
- Session-aware navbar
  - Shows user name (or email fallback) when logged in
  - Logout button for current session
- Idea submission form for authenticated users
- Latest ideas list (up to 10 rows)
- Remove button only for idea owners

## Tech Stack

- React 19
- TypeScript
- Vite
- Appwrite SDK
- TanStack Query
- ESLint

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_APPWRITE_ENDPOINT=https://<your-appwrite-endpoint>/v1
VITE_APPWRITE_PROJECT_ID=<your-project-id>
VITE_APPWRITE_DATABASE_ID=<your-database-id>
VITE_APPWRITE_IDEA_TABLE_ID=<your-ideas-table-id>
```

Notes:

- `VITE_APPWRITE_ENDPOINT` and `VITE_APPWRITE_PROJECT_ID` are used in `src/libs/appwrite.ts`.
- `VITE_APPWRITE_DATABASE_ID` and `VITE_APPWRITE_IDEA_TABLE_ID` are used in `src/libs/services/ideas.ts`.

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Scripts

- `npm run dev` - Start dev server
- `npm run build` - Type-check and build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Project Structure

```text
src/
  libs/
    appwrite.ts            # Appwrite client/service instances
    services/
      auth.ts              # Auth API calls
      ideas.ts             # Ideas table API calls
    hooks/
      useAuth.ts           # Auth query + mutations
      useIdeas.ts          # Ideas query + mutations
  pages/
    Home.tsx               # Submit/list/remove ideas
    Login.tsx              # Login/register page
  App.tsx                  # Navbar and page switch
  index.css                # App styling
  main.tsx                 # QueryClient provider bootstrap
```

## Data Flow

1. UI calls hook functions from `useAuth` and `useIdeas`.
2. Hooks call service-layer functions in `libs/services/*`.
3. Services call Appwrite SDK methods.
4. TanStack Query cache updates keep UI in sync after mutations.

## Appwrite Setup Checklist

- Create an Appwrite project.
- Create a database and an ideas table.
- Add columns used by this app:
  - `userId` (string)
  - `title` (string)
  - `description` (string)
- Configure permissions so authenticated users can create/read rows and owners can delete their own rows.

## Notes

- Routing currently uses simple `window.location.pathname` checks (`/` and `/login`).
- If you want SPA-style navigation, migrate to React Router in a future update.
