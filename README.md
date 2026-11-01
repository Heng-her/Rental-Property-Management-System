# SmartRent — Property & Rental Management System
> ប្រព័ន្ធគ្រប់គ្រងការជួល និងអចលនទ្រព្យ (Multi-Tenant SaaS Foundation)

SmartRent is an enterprise-grade Property & Rental Management platform built with Nuxt 4, Vue 3, TypeScript, Tailwind CSS, Drizzle ORM, and MySQL.

---

## 🛠️ Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| **Framework** | [Nuxt 4](https://nuxt.com/) (v4.6+) | Full-stack Vue framework & Nitro server engine |
| **Frontend** | [Vue 3](https://vuejs.org/) (v3.5+) | Reactive component framework (Composition API) |
| **Language** | [TypeScript](https://www.typescriptlang.org/) (v5.8+) | End-to-end type safety |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) (v3.4+) | Utility-first responsive styling via `@nuxtjs/tailwindcss` |
| **Database** | [MySQL](https://www.mysql.com/) | Relational database storage |
| **ORM** | [Drizzle ORM](https://orm.drizzle.team/) & `mysql2` | Type-safe SQL ORM and connection pooling |
| **Migrations** | [Drizzle Kit](https://orm.drizzle.team/kit-docs/overview) | Database schema migrations and introspection |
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
│   ├── database/             # Drizzle client, pool configuration & schema
│   │   ├── index.ts          # Reusable MySQL connection pool & Drizzle instance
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
- **MySQL**: `v8.x` running locally or via Docker

### 2. Installation

Clone the repository and install all dependencies:

```bash
npm install
```

### 3. Environment Configuration

Copy the example environment configuration:

```bash
# On Windows PowerShell
Copy-Item .env.example .env

# On Unix / Bash
cp .env.example .env
```

Update `.env` with your MySQL database credentials:

```env
DATABASE_URL=mysql://<username>:<password>@<host>:3306/<database_name>
```

> **Security Note:** `.env` is ignored by Git and should never contain production secrets committed to version control.

---

## 💻 Development Commands

| Command | Description |
|---|---|
| `npm run dev` | Launch local development server at `http://localhost:3000` |
| `npm run build` | Build the application for production (client & Nitro server) |
| `npm run preview` | Preview production build locally |
| `npm run typecheck` | Run TypeScript validation (`vue-tsc --noEmit`) |
| `npm run postinstall` | Generate Nuxt TypeScript definitions (`nuxt prepare`) |

---

## 🗄️ Database & Drizzle Migration Commands

| Command | Description |
|---|---|
| `npm run db:check` | Validate Drizzle configuration and schema integrity |
| `npm run db:generate` | Generate SQL migration files from Drizzle schema definitions |
| `npm run db:migrate` | Apply pending migrations to the MySQL database |
| `npm run db:push` | Synchronize schema directly to database (rapid development) |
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
