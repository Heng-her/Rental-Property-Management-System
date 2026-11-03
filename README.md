# SmartRent — Property & Rental Management System
> ប្រព័ន្ធគ្រប់គ្រងការជួល និងអចលនទ្រព្យ (Multi-Tenant SaaS Foundation)

SmartRent is an enterprise-grade Property & Rental Management platform built with Nuxt 4, Vue 3, TypeScript, Tailwind CSS, Drizzle ORM, and Cloudflare D1 (Serverless SQLite).

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | [Nuxt 4](https://nuxt.com/) (v4.6+) | Full-stack Vue framework & Nitro server engine |
| **Frontend** | [Vue 3](https://vuejs.org/) (v3.5+) | Reactive component framework (Composition API) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (v5.8+) | End-to-end type safety |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) (v3.4+) | Utility-first responsive styling via `@nuxtjs/tailwindcss` |
| **UI Components**| [shadcn-vue](https://www.shadcn-vue.com/) & [Reka UI](https://reka-ui.com/) | Accessible, customizable UI component system |
| **Database** | [Cloudflare D1](https://developers.cloudflare.com/d1/) | Serverless edge SQLite database (Free Tier) |
| **ORM** | [Drizzle ORM](https://orm.drizzle.team/) & `drizzle-orm/d1` | Type-safe SQL ORM for Cloudflare D1 |
| **Migrations** | [Drizzle Kit](https://orm.drizzle.team/kit-docs/overview) & [Wrangler](https://developers.cloudflare.com/workers/wrangler/) | Schema migrations and Cloudflare database executions |
| **Validation** | [Zod](https://zod.dev/) | Runtime and API request schema validation |
| **Forms** | [VeeValidate](https://vee-validate.logaretm.com/) | Form validation with `@vee-validate/zod` |
| **State & Fetch**| [@tanstack/vue-query](https://tanstack.com/query) | Async server-state caching and fetching |
| **Icons & Dates**| [Lucide Vue](https://lucide.dev/) & [date-fns](https://date-fns.org/) | UI iconography and robust date calculations |

---

## 📁 Project Structure

SmartRent adopts a clean Nuxt 4 directory convention separating client, server, and shared definitions:

```text
├── app/                      # Client Application Layer
│   ├── assets/               # Global CSS & Tailwind stylesheets
│   ├── components/           # Reusable Vue UI components
│   ├── composables/          # Vue Composition API composables
│   ├── layouts/              # Nuxt layout templates
│   ├── pages/                # File-based routing pages
│   └── app.vue               # Root application entry component
│
├── server/                   # Nitro Server & Backend API Layer
│   ├── api/                  # API route handlers (e.g., health.get.ts)
│   ├── database/             # Drizzle D1 client & schema
│   │   ├── index.ts          # useDrizzle() D1 helper & database client
│   │   └── schema/           # Schema definitions and exports
│   │       └── index.ts
│   ├── middleware/           # Server-side request middleware
│   ├── repositories/         # Database access layer
│   ├── services/             # Business logic layer (e.g., health.service.ts)
│   └── utils/                # Server helper functions
│
├── shared/                   # Universal Code (Available to Client & Server)
│   ├── schemas/              # Reusable Zod validation schemas
│   └── types/                # Shared TypeScript models and envelopes
│
├── drizzle/                  # Drizzle Kit migration SQL files
├── docs/                     # Project documentation & business rules
├── public/                   # Public static assets (favicon, robots.txt)
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
├── .npmrc                    # Windows PowerShell script execution config
├── drizzle.config.ts         # Drizzle Kit configuration (MySQL dialect)
├── nuxt.config.ts            # Nuxt 4 project configuration
├── tailwind.config.ts        # Tailwind CSS theme configuration
├── tsconfig.json             # TypeScript project references
└── package.json              # Project dependencies and npm scripts
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: `v22.x` or later
- **npm**: `v10.x` or later
- **Cloudflare Wrangler**: Installed locally via npm (included in devDependencies)

### 2. Installation

Clone the repository and install all dependencies:

```bash
npm install
```

### 3. Database Setup (Cloudflare D1)

SmartRent uses Cloudflare D1 (Serverless SQLite). In local development, Wrangler creates and manages the database automatically in `.wrangler/state/v3/d1`:

```bash
# Test local D1 connection
npm run db:test
```

---

## 💻 Development Commands

| Command | Description |
|---|---|
| `npm run dev` | Launch local development server at `http://localhost:3000` |
| `npm run build` | Build the application for Cloudflare Pages (`dist/_worker.js`) |
| `npm run preview` | Preview production build locally |
| `npm run typecheck` | Run TypeScript validation (`vue-tsc --noEmit`) |
| `npm run postinstall` | Generate Nuxt TypeScript definitions (`nuxt prepare`) |

---

## 🗄️ Database & Cloudflare D1 Migration Commands

| Command | Description |
|---|---|
| `npm run db:test` | Test connection to local Cloudflare D1 database |
| `npm run db:generate` | Generate SQL migration files from Drizzle schema into `./drizzle` |
| `npm run db:migrate:local` | Apply migrations to local Wrangler D1 database |
| `npm run db:migrate:remote` | Apply migrations to live Cloudflare D1 database on production |
| `npm run db:check` | Validate Drizzle configuration and schema integrity |
| `npm run db:studio` | Launch Drizzle Studio web GUI for database inspection |

---

## 🩺 API Health Endpoint

SmartRent exposes a decoupled health check endpoint:

- **Route:** `GET /api/health`
- **Handler:** `server/api/health.get.ts`
- **Service:** `server/services/health.service.ts`

**Example Response:**
```json
{
  "status": "ok",
  "service": "SmartRent Property Management API",
  "version": "0.1.0",
  "environment": "development",
  "timestamp": "2026-11-01T02:20:00.000Z",
  "uptimeSeconds": 42
}
```
