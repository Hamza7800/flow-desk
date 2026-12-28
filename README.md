<div align="center">
  <img src="./public/flow-logo.png" alt="Flow Desk Logo" width="72" height="72" />
  <h1>Flow Desk</h1>
  <p><strong>A fast, multi-tenant project management and issue tracking workspace inspired by Linear and Jira.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/React-19-149eca?logo=react" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5.8-3178c6?logo=typescript" alt="TypeScript 5.8" />
    <img src="https://img.shields.io/badge/Drizzle_ORM-Turso_%2F_LibSQL-c5f74f?logo=drizzle" alt="Drizzle ORM + Turso" />
    <img src="https://img.shields.io/badge/Auth-Better_Auth-ef4444" alt="Better Auth" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss" alt="Tailwind CSS v4" />
  </p>
</div>

---

## Overview

**Flow Desk** is a modern project management tool built around organization-based workspaces, team hierarchies, drag-and-drop Kanban boards, rich block specs, and fine-grained role-based access control (RBAC).

The primary engineering focus of Flow Desk is **perceived and actual speed**:
- **Zero-latency UI interactions** via optimistic TanStack Query mutations across team, project, detail, and personal caches — complete with multi-query snapshot rollbacks on failure.
- **Low-overhead server reads** via an in-memory LRU cache (`cache-manager` + `keyv` + `cacheable`) wrapping Drizzle ORM queries and permission checks inside Next.js Server Actions.
- **Persistent workspace ergonomics** via client-side Zustand stores that remember layout modes, grouping axes, and visible card properties without extra round-trips.

---

## Key Features

### Multi-Tenant Organizations & Teams
- **Isolated Workspaces (`/[slug]`)**: Create multiple organizations and switch seamlessly between workspaces.
- **Team Spaces**: Structure each organization into focused teams (e.g., *Frontend*, *Backend*, *Design*, *Mobile*) with dedicated issue and project views.
- **Invitation Lifecycle**: Invite collaborators by email with pre-assigned roles, and manage pending invitations (accept, reject, or revoke).

### Dual Views & Drag-and-Drop Boards
- **Kanban Board & High-Density List Views**: Toggle instantly between Board and List layouts for both **Issues** and **Projects**.
- **Dynamic Grouping**: Group items on the fly by **Status** (`Backlog`, `Planned`, `In Progress`, `Completed`, `Canceled`) or **Priority** (`Urgent`, `High`, `Medium`, `Low`, `No Priority`).
- **Multi-Sensor Drag & Drop**: Move issues and projects across status or priority columns using mouse, touch, or keyboard navigation powered by `@dnd-kit`.
- **Customizable Display Properties**: Show or hide status, priority, assignees, project leads, members, labels, and timestamps with persisted view preferences.

### Rich Issue Tracking & Project Scoping
- **BlockNote Rich-Text Editor**: Author structured issue and project descriptions with a clean, dark-themed block editor (`@blocknote/react`).
- **Inline Validated Editing**: Update titles, descriptions, statuses, priorities, assignees, and color-coded workspace labels inline without modal friction.
- **Auto-Generated Identifiers & Audit Trail**: Issues and projects receive workspace-prefixed identifiers (e.g., `HOR-14`) and automatically record an **Activity Log** for status, priority, and assignee changes.
- **Private Projects**: Restrict sensitive projects (`isPrivate`) so only workspace admins, the project lead, and explicitly assigned project members can view or modify them.
- **Personal Triage ("My Issues")**: Dedicated views for issues **Assigned to you** and **Created by you** across the active organization.

### Role-Based Access Control (RBAC)
Built on **Better Auth's Organization & Access Control** plugins (`src/lib/permissions.ts`), permissions are enforced both on the server (inside Server Actions) and on the client (`<PermissionGate>`):

| Capability | Owner | Admin | Member |
| :--- | :---: | :---: | :---: |
| Update / delete organization workspace | Yes | Update only | No |
| Create & manage teams / team members | Create, update, delete | Create, update | View assigned teams |
| View all team data across workspace | Yes | Yes | Own teams only |
| Private project visibility | All projects | All projects | Lead or project member |
| Projects (`create` / `update` / `archive` / `delete`) | Full access | Create, update, archive | Create, update, manage members |
| Issues (`create` / `update` / `delete`) | Full access | Create, update | Create, update (delete own) |
| Workspace labels & comments | Full access | Create, update | Create labels; full own comments |

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js 16 (App Router, Turbopack, Standalone) & React 19 | Full-stack React framework & Server Actions |
| **Language** | TypeScript 5.8 | End-to-end static typing |
| **Database & ORM** | Turso (`@libsql/client`) & Drizzle ORM | Edge-ready SQLite/LibSQL database & type-safe SQL queries |
| **Authentication & RBAC** | Better Auth + `@better-auth/stripe` | Sessions, organizations, teams, access control & Stripe customer setup |
| **Client Data & Cache** | TanStack React Query v5 | Async state, cache invalidation & optimistic UI rollbacks |
| **Client UI State** | Zustand (with `persist`) | Persisted board/list view modes, grouping & display properties |
| **Server Caching** | `cache-manager`, `keyv`, `cacheable` | In-memory LRU caching for high-frequency Server Action reads |
| **UI & Styling** | Tailwind CSS v4, HeroUI v3, Radix UI / shadcn | Dark-first Linear-inspired component system |
| **Drag & Drop** | `@dnd-kit/core` & `@dnd-kit/sortable` | Accessible pointer, touch & keyboard Kanban interactions |
| **Rich Text** | BlockNote (`@blocknote/react`, `@blocknote/mantine`) | Block-based rich-text editor for specs and descriptions |
| **Forms & Validation** | React Hook Form, Zod v4, `@t3-oss/env-nextjs` | Schema validation for forms, Server Actions & environment variables |
| **DevOps** | Docker (Node 24 multi-stage) & Jenkins | Standalone containerization & automated release pipeline |

---

## Project Structure

```text
flow-desk/
├── drizzle/                        # Drizzle SQL migrations & metadata snapshots
├── public/                         # Brand assets, icons & PWA manifest images
├── src/
│   ├── app/
│   │   ├── (public)/               # Public marketing landing page (/)
│   │   ├── (auth)/                 # Authentication routes (/sign-in, /sign-up)
│   │   ├── (protected)/
│   │   │   ├── onboarding/         # First-time user onboarding flow
│   │   │   ├── organizations/      # Workspace selector
│   │   │   ├── create-new-org/     # Organization creation page
│   │   │   └── [slug]/
│   │   │       ├── (dashboard)/    # Main app: My Issues, Teams, Projects, Issues, Members, Invitations
│   │   │       └── (settings)/     # Workspace, Team, Member, Invitation, Billing & Profile settings
│   │   └── api/auth/[...all]/      # Better Auth API route handler
│   ├── components/                 # Shared UI, DnD contexts, Auth/Org providers & PermissionGate
│   ├── hooks/                      # TanStack Query hooks with optimistic updates
│   ├── lib/                        # RBAC definitions, LRU cache helpers, DnD group configs & query keys
│   ├── server/
│   │   ├── better-auth/            # Better Auth server/client setup & plugins
│   │   └── db/                     # Drizzle LibSQL client & relational schema
│   ├── server-actions/             # Authenticated Server Actions (issues, projects, teams, orgs, members, labels)
│   ├── store/                      # Persisted Zustand stores for issue & project view preferences
│   ├── styles/                     # Tailwind CSS v4 theme tokens & BlockNote dark overrides
│   ├── zod-schema/                 # Shared Zod validation schemas
│   └── env.js                      # Runtime & build-time environment validation
├── seed.ts                         # Demo workspace, team, project & issue seeder
├── Dockerfile                      # 3-stage standalone production Docker image
└── Jenkinsfile                     # Automated version bump, image build, Nexus push & Git tag pipeline
```

---

## Getting Started

### 1. Prerequisites
- **Node.js** `>= 20` (`24.x` recommended; used in Docker)
- **pnpm** `10.x` (`corepack enable pnpm`)
- A **Turso** (LibSQL) database URL and auth token (or local `libsql-server`)
- **Stripe** API test keys (used by the Better Auth Stripe plugin)

### 2. Install Dependencies

```bash
git clone https://github.com/Hamza7800/flow-desk.git
cd flow-desk
pnpm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory and populate the required variables validated in `src/env.js`:

```env
# Better Auth
BETTER_AUTH_SECRET="replace-with-a-secure-random-32-char-secret"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000"

# Turso / LibSQL Database
TURSO_CONNECTION_URL="libsql://your-database-name-your-org.turso.io"
TURSO_AUTH_TOKEN="your-turso-auth-token"

# Stripe (Better Auth Stripe Plugin)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# UploadThing
UPLOADTHING_TOKEN="your-uploadthing-token"
```

> **Tip:** For container builds or CI checks where runtime secrets are injected later, set `SKIP_ENV_VALIDATION=true`.

### 4. Push the Database Schema

Apply the Drizzle schema (`src/server/db/schema.ts`) to your Turso / LibSQL instance:

```bash
pnpm db:push
```

You can inspect and browse your tables visually at any time with Drizzle Studio:

```bash
pnpm db:studio
```

### 5. Demo Accounts & Seed Data (Optional)

`seed.ts` provisions realistic multi-tenant demo data including **2 users**, **3 organizations** with varied RBAC roles, **6 teams**, **22 projects** (public & private), **150+ labeled issues**, and threaded comments:

| Demo User | Email | Password | Horizon Labs | Craft Studio | Pixel Works |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **Alex Rivera** | `alex@demo.com` | `demo1234` | `owner` | `admin` | `member` |
| **Jordan Kim** | `jordan@demo.com` | `demo1234` | `admin` | `member` | `owner` |

Once seeded, you can also sign in instantly from `/sign-in` using the one-click **Demo Login** button.

### 6. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Start the Next.js development server with Turbopack |
| `pnpm build` | Build the production standalone Next.js application |
| `pnpm start` | Start the production server |
| `pnpm preview` | Build and immediately start the production server locally |
| `pnpm check` | Run ESLint and TypeScript type-checking (`next lint && tsc --noEmit`) |
| `pnpm lint` | Run Next.js ESLint checks |
| `pnpm lint:fix` | Run ESLint with automatic fixes |
| `pnpm typecheck` | Run TypeScript compiler checks without emitting files |
| `pnpm format:check` | Verify code formatting with Prettier |
| `pnpm format:write` | Format all `.ts`, `.tsx`, `.js`, `.jsx`, and `.mdx` files with Prettier |
| `pnpm db:generate` | Generate SQL migration files from `src/server/db/schema.ts` |
| `pnpm db:migrate` | Run pending Drizzle migrations |
| `pnpm db:push` | Push schema changes directly to the Turso / LibSQL database |
| `pnpm db:studio` | Launch Drizzle Studio database GUI |

---

## Docker & CI/CD

### Standalone Docker Build

Flow Desk ships with Next.js `output: "standalone"` and a 3-stage `Dockerfile` (`dependencies` → `builder` → `runner` on `node:24.13.0-slim`).

```bash
# Build the production image
docker build \
  --build-arg NEXT_PUBLIC_BETTER_AUTH_URL="http://localhost:3000" \
  -t flow-desk:latest .

# Run the container with your runtime .env
docker run -p 3000:3000 --env-file .env flow-desk:latest
```

### Jenkins Release Pipeline

The included `Jenkinsfile` automates releases across four stages:
1. **Bump Version**: Increments `package.json` (`patch`, `minor`, or `major`).
2. **Build Image**: Builds the standalone Docker image with OCI version and Git revision labels.
3. **Push to Nexus**: Publishes the versioned image to the configured container registry.
4. **Commit & Tag**: Commits the version bump and pushes an annotated Git release tag (`vX.Y.Z`).
