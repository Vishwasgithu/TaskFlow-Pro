# TaskFlow Pro

TaskFlow Pro is a dark-themed SaaS project and task management workspace built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Prisma (SQLite)**. It includes views for dashboards, projects, tasks, sprint calendars, team directories, and a browser-based peer-to-peer WebRTC video meeting room.

## Features

- **Dashboard (`/dashboard`)** — Overview cards for active projects, completed tasks, overdue tasks, and team size, plus status/priority breakdowns and a recent activity feed.
- **Projects (`/projects`)** — Project cards with status badges, task completion progress bars, member avatars, live filtering, and a modal to add new projects.
- **Tasks & Issues (`/tasks`)** — Issue table with priority indicators, status filter tabs (`All`, `Todo`, `In Progress`, `In Review`, `Done`), project labels, and assignees.
- **Sprint Calendar (`/calendar`)** — Monthly grid view highlighting project milestones and deadlines.
- **Team Directory (`/team`)** — Collaborator cards showing roles, availability indicators, and quick links to start a video call.
- **Video Meet (`/meet`)** — Real-time peer-to-peer video and audio room powered by WebRTC (`BroadcastChannel` signaling across same-origin tabs) with mic/camera toggles and in-room chat.
- **Stats API (`GET /api/stats`)** — Server-side API route querying Prisma for project counts, task counts (total, completed, overdue, grouped by status), team size, and the latest 5 activity entries.

> **Note:** There is no root `/` landing page yet—navigate to `/dashboard` after starting the app. The dashboard UI pages currently render client-side sample data while the Prisma schema, seed script, and `GET /api/stats` endpoint provide the database-backed layer.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| UI & Language | React 18, TypeScript 5 |
| Styling | Tailwind CSS 3, PostCSS, Autoprefixer, `clsx`, `tailwind-merge` |
| Icons & Motion | Lucide React, Framer Motion |
| Database & ORM | SQLite, Prisma 5 |
| Password Hashing | `bcryptjs` (used in `prisma/seed.ts`) |
| Real-Time Video | Native WebRTC API + `BroadcastChannel` |

## Project Structure

```text
.
├── app/
│   ├── (dashboard)/
│   │   ├── calendar/page.tsx   # Sprint calendar view
│   │   ├── dashboard/page.tsx  # Main dashboard overview
│   │   ├── meet/page.tsx       # Peer-to-peer WebRTC video room
│   │   ├── projects/page.tsx   # Project management & modal
│   │   ├── tasks/page.tsx      # Task & issue tracker table
│   │   └── team/page.tsx       # Team members directory
│   ├── api/
│   │   └── stats/route.ts      # GET /api/stats endpoint (Prisma)
│   ├── globals.css             # Tailwind base styles & glass-card theme
│   └── layout.tsx              # Root layout with Sidebar & Navbar
├── components/
│   ├── layout/
│   │   ├── navbar.tsx          # Top search bar & status header
│   │   └── sidebar.tsx         # Navigation sidebar
│   └── ui/
│       └── skeleton.tsx        # Loading skeleton component
├── lib/
│   ├── api-response.ts         # Standardized JSON API response helpers
│   ├── prisma.ts               # PrismaClient singleton instance
│   └── utils.ts                # Tailwind class-merging helper (cn)
├── prisma/
│   ├── migrations/             # Committed Prisma SQLite migrations
│   ├── schema.prisma           # Database schema (8 models)
│   └── seed.ts                 # Sample data seed script
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── tsconfig.json
```

## Database Schema

The Prisma schema (`prisma/schema.prisma`) targets SQLite and defines the following models:

- `User` — Team members with roles (`ADMIN`, `MANAGER`, `EMPLOYEE`), avatar initials, and hashed passwords
- `Project` — Workspace projects with status (`ACTIVE`, `ON_HOLD`, `COMPLETED`) and accent color
- `ProjectMember` — Join table assigning users to projects with project-level roles
- `Task` — Tasks/issues linked to a project, creator, and optional assignee, with priority, status, and due date
- `Comment` — Task comments authored by users
- `Notification` — User notification records with read state
- `CalendarEvent` — Milestones and scheduled events optionally linked to a project
- `Activity` — Recent workspace activity log entries

## Getting Started

### Prerequisites

- **Node.js** 18.17+ (LTS recommended)
- **npm** (included with Node.js)

### Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd TaskFlow-Pro
   ```

2. **Install dependencies**

   `npm install` automatically runs `prisma generate` via the `postinstall` script.

   ```bash
   npm install
   ```

3. **Apply database migrations**

   This creates the local SQLite database at `prisma/dev.db` (ignored by Git) using the committed migration files in `prisma/migrations/`.

   ```bash
   npx prisma migrate deploy
   ```

4. **Seed sample data (optional)**

   Populates the database with 10 users, 6 projects, 50 tasks, 30 comments, and 5 activity entries.

   ```bash
   npx prisma db seed
   ```

   > **Security note:** `prisma/seed.ts` sets a hardcoded demo password (`TaskFlow2026!`) for seeded accounts. Replace this with an environment variable before using seeded accounts outside local development.

5. **Start the development server**

   ```bash
   npm run dev
   ```

6. **Open the application**

   - Dashboard: `http://localhost:3000/dashboard`
   - Video Meet test: open `http://localhost:3000/meet` in two browser tabs (same browser profile) to test peer-to-peer WebRTC connection and chat.
   - Stats API: `http://localhost:3000/api/stats`

## Environment Variables

No `.env` file is currently required for local setup—`prisma/schema.prisma` is configured directly with `url = "file:./dev.db"`. If you later switch to a hosted database or add authentication/external integrations, store secrets in `.env.local` or `.env` (already excluded by `.gitignore`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the application for production |
| `npm start` | Start the production server after building |
| `npm run lint` | Run ESLint checks via Next.js |
| `npx prisma migrate deploy` | Apply existing database migrations |
| `npx prisma db seed` | Seed the local SQLite database with sample records |
| `npx prisma studio` | Open Prisma Studio to inspect database records |
