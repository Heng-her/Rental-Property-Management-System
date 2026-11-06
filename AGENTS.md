# AGENTS.md

# SmartRent — Property & Rental Management System

## 1. Project Overview

SmartRent is a Property & Rental Management System designed to manage rental properties, apartments, condominiums, rooms, tenants, rental contracts, utility meters, monthly billing, invoices, payments, expenses, and maintenance.

The system should support:

- Individual property owners.
- Multiple property owners.
- Property management companies.
- Apartment and condominium management.
- Rental house management.
- Staff who manage daily operations.
- Tenants who access their rental information.

The system must be designed with scalability and maintainability in mind.

**Important:** This is a business management system, not just a CRUD application.

Always understand the business workflow and entity relationships before implementing features.

---

## 2. Core Development Principles

Follow these principles throughout the project:

1. Prioritize correct business logic over visual appearance.
2. Keep the architecture modular and maintainable.
3. Avoid unnecessary code duplication.
4. Use reusable components and shared utilities.
5. Keep frontend and backend responsibilities separated.
6. Validate data on both frontend and backend where appropriate.
7. Enforce authorization on the backend.
8. Use database transactions for operations that modify multiple related records.
9. Preserve historical financial records.
10. Never silently modify finalized invoices or payments.
11. Handle loading, error, empty, and success states.
12. Avoid implementing features outside the requested scope without discussion.
13. Strict No-Mocking Rule for API and Backend: Never use mock fallback data or dummy credentials for database connections or API endpoints. If database bindings (e.g., Cloudflare D1 binding "DB") are missing, fail cleanly with clear errors without falling back to mock strings or fake records. Mock data is strictly restricted to isolated, pure UI component layout prototyping; when fetching from or implementing APIs, all mock return data must be completely removed.
14. Strict UI Component & Library Reuse Principle (Always Use Existing UI Components & Reka UI): Never write raw native HTML elements (such as raw <button>, native <select>, or custom inline modal divs) or rebuild UI from scratch when components exist in ~/components/ui (such as Button, AppSelect, AppTabs, Dialog, Popover, Table, Badge, Card) or when headless primitives from reka-ui can be utilized. Always prioritize calling project UI library components.

## 3. UI/UX Development Rules

UI design is flexible.

Do NOT force a specific visual design, color palette, dashboard layout, component style, or navigation structure unless explicitly requested.

The AI Agent may make independent UI/UX decisions based on:

- User experience.
- Business requirements.
- Accessibility.
- Responsive behavior.
- Consistency.
- Data readability.
- Ease of daily operations.

However:

- Keep the interface professional and easy to use.
- Use consistent design patterns throughout the application.
- Make important financial information easy to understand.
- Avoid unnecessarily complicated forms.
- Provide clear validation messages.
- Use confirmation dialogs for destructive operations.
- Ensure responsive behavior on desktop, tablet, and mobile.

If the project already contains a UI design system, follow the existing implementation instead of replacing it.

### 3.1 Strict UI Component & Library Reuse Standards (វិធានតឹងរ៉ឹង៖ ត្រូវប្រើ Reusable Components & UI Library ជានិច្ច ហាម Rebuild UI ដោយប្រើ Raw Native HTML)

The project includes an established, high-quality UI component library in `~/components/ui` built on top of **`reka-ui`**, **Tailwind CSS**, **`@lucide/vue`**, and **`class-variance-authority`**.

Whenever creating, modifying, or refactoring ANY user interface in SmartRent, **YOU MUST ALWAYS USE THESE UI COMPONENTS**. Never write raw native HTML elements or reinvent styling from scratch when an equivalent component exists.

| UI Pattern | Project Component | Location | Never Use (Forbidden) |
| :--- | :--- | :--- | :--- |
| **Buttons** | `<Button>` / `<AppButton>` | `~/components/ui/button/Button.vue` | Raw `<button>` with inline Tailwind classes |
| **Badges & Status Tags** | `<Badge>` | `~/components/ui/badge/Badge.vue` | Raw `<span class="rounded-full bg-...">` |
| **Cards & Containers** | `<Card>`, `<CardHeader>`, `<CardTitle>`, `<CardDescription>`, `<CardContent>`, `<CardFooter>` | `~/components/ui/card/` | Ad-hoc card containers where standard card structure applies |
| **Dialogs & Modals** | `<Dialog>`, `<DialogContent>`, `<DialogHeader>`, `<DialogTitle>`, `<DialogDescription>`, `<DialogFooter>` | `~/components/ui/dialog/` | Raw inline modal divs, native `<dialog>` |
| **Dropdown Menus** | `<DropdownMenu>`, `<DropdownMenuTrigger>`, `<DropdownMenuContent>`, `<DropdownMenuItem>`, `<DropdownMenuSeparator>` | `~/components/ui/dropdown-menu/` | Custom dropdown menus made with raw `<div>` and click listeners |
| **Inputs** | `<Input>` | `~/components/ui/input/Input.vue` | Raw `<input>` tags missing standard design tokens |
| **Popovers** | `<Popover>`, `<PopoverTrigger>`, `<PopoverContent>` | `~/components/ui/popover/` | Custom floating popups or tooltips with absolute positioning |
| **Selects & Pickers** | `<AppSelect>`, `<Select>`, `<SelectTrigger>`, `<SelectContent>`, `<SelectItem>` | `~/components/ui/AppSelect.vue`, `~/components/ui/select/` | Raw native `<select>` element |
| **Tables** | `<Table>`, `<TableHeader>`, `<TableBody>`, `<TableRow>`, `<TableHead>`, `<TableCell>`, `<TableEmpty>` | `~/components/ui/table/` | Raw `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` with ad-hoc classes |
| **Navigation Tabs** | `<AppTabs>` | `~/components/ui/AppTabs.vue` | Manual rows of `<button>` tags with ternary classes |

**STRICT COMPONENT RULES:**

1. **Buttons — NEVER use native `<button>`:**
   - ALWAYS import and use `<Button>` (or `<AppButton>`) from `~/components/ui/button/Button.vue`.
   - Built-in variants: `variant="primary" | "secondary" | "outline" | "ghost" | "link" | "destructive" | "danger" | "subtle-primary" | "subtle-destructive" | "subtle-secondary"`.
   - Built-in sizes: `size="xs" | "sm" | "md" | "icon-xs" | "icon-sm" | "icon"`.
   - Built-in props: `:loading="boolean"`, `:disabled="boolean"`, `:icon="LucideIcon"`.

2. **Badges — NEVER write custom status spans:**
   - ALWAYS use `<Badge>` for status labels (e.g. Occupied, Available, Paid, Pending, Reserved, Maintenance).
   - Solid variants: `variant="default" | "secondary" | "destructive" | "success" | "warning" | "info"`.
   - Outline variants: `variant="outlineSuccess" | "outlineWarning" | "outlineDestructive" | "outlineInfo" | "outline"`.

3. **Cards — NEVER write ad-hoc card shells:**
   - Use `<Card>`, `<CardHeader>`, `<CardTitle>`, `<CardDescription>`, `<CardContent>`, `<CardFooter>` for self-contained UI blocks, dashboard widgets, and summary cards.

4. **Dialogs & Modals — ALWAYS use Shadcn Dialog Primitives & Modular Components:**
   - ALWAYS use the unified Dialog primitives from `~/components/ui/dialog/` (`Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`).
   - Extract page-specific dialogs (forms, detailed previews, confirmation prompts) into dedicated reusable components in `~/components/<module>/` (e.g. `PropertyDialog.vue`, `PropertyEditDialog.vue`, `RoomDialog.vue`, `RoomInvoiceDialog.vue`, `DeleteConfirmDialog.vue`).
   - NEVER duplicate modal markup for "Add" and "Edit" of the same entity. Consolidate them into a single dual-mode dialog using `isEdit` conditional behavior.
   - Never write inline modals larger than 10 lines directly in page files.

5. **Dropdown Menus — NEVER use manual click-toggle divs:**
   - ALWAYS use `<DropdownMenu>`, `<DropdownMenuTrigger>`, `<DropdownMenuContent>`, `<DropdownMenuItem>`, `<DropdownMenuSeparator>` from `~/components/ui/dropdown-menu/`.

6. **Inputs — ALWAYS use `<Input>`:**
   - ALWAYS use `<Input>` from `~/components/ui/input/Input.vue` for text, search, and number fields.

7. **Popovers — ALWAYS use `<Popover>`:**
   - ALWAYS use `<Popover>`, `<PopoverTrigger>`, `<PopoverContent>` from `~/components/ui/popover/` for interactive floating panels.

8. **Selects & Dropdowns — NEVER use native `<select>`:**
   - ALWAYS use `<AppSelect>` from `~/components/ui/AppSelect.vue` or `~/components/ui/select/`.

9. **Tables — NEVER write raw `<table>` with inline Tailwind:**
   - ALWAYS use `<Table>`, `<TableHeader>`, `<TableBody>`, `<TableRow>`, `<TableHead>`, `<TableCell>`, `<TableEmpty>` from `~/components/ui/table/`.

10. **Navigation Tabs — ALWAYS use `<AppTabs>`:**
    - ALWAYS use `<AppTabs>` from `~/components/ui/AppTabs.vue` with `:items="tabItems"` and `v-model="activeTab"`.

11. **Headless Primitives — ALWAYS Leverage `reka-ui`:**
    - The project is built on `reka-ui`.
    - For all complex interactive patterns (DropdownMenu, Popover, Combobox, Accordion, Tooltip, Dialog, Tabs, Collapsible), always utilize `reka-ui` headless primitives instead of writing custom DOM listeners or reinventing the wheel.

12. **Icons — ALWAYS use `@lucide/vue`:**
    - Use standard Lucide Vue icons consistently with appropriate sizing (`h-3.5 w-3.5`, `h-4 w-4`).

## 4. Core System Modules

### 4.1 Dashboard

Provide an overview of:

- Total properties.
- Total buildings.
- Total floors.
- Total rooms.
- Occupied rooms.
- Available rooms.
- Total tenants.
- Monthly rental income.
- Utility revenue.
- Total expenses.
- Outstanding balances.
- Payment collection statistics.

Dashboard information must respect the logged-in user's permissions and property access.

### 4.2 Property Management

Manage different property types:

- Rental houses.
- Apartment buildings.
- Condominiums.
- Other rental properties.

A property should contain:

- Property name.
- Property type.
- Address.
- Description.
- Images.
- Status.
- Owner relationships.

Support multiple properties under one owner.

Support multiple owners for a property when applicable.

### 4.3 Owner Management

Manage property owners.

Information may include:

- Full name.
- Phone number.
- Email.
- Address.
- Identification information.
- Profile photo.
- Documents.
- Ownership relationships.

An owner can own multiple properties.

A property may have multiple owners.

Use a many-to-many relationship where appropriate.

### 4.4 Building, Floor, and Room Management

Organize rental spaces using this hierarchy:

Property
-> Building
-> Floor
-> Room / Unit

Support properties that do not require buildings or floors.

Room information includes:

- Room number.
- Room type.
- Floor.
- Monthly rental price.
- Room status.
- Utility meter relationships.
- Current tenant relationship.

Room statuses should include:

- Available.
- Occupied.
- Reserved.
- Maintenance.
- Inactive.

Do not treat a room as occupied merely because a tenant record exists. Use valid rental contract status and dates.

### 4.5 Tenant Management

Manage tenant information:

- Full name.
- Phone number.
- Email.
- Address.
- Identification documents.
- Emergency contact.
- Profile photo.

A tenant may have multiple historical contracts.

Maintain rental history even after a tenant moves out.

### 4.6 Rental Contract Management

A rental contract connects:

- Property.
- Room.
- Tenant.
- Rental period.
- Rental price.
- Security deposit.
- Payment terms.

Support:

- Contract creation.
- Contract renewal.
- Contract termination.
- Contract expiration.
- Historical contracts.
- Contract documents.

Validate overlapping active contracts for the same room.

Do not allow two active rental contracts to occupy the same room during overlapping periods unless an explicitly supported business case exists.

### 4.7 Utility Management

Support water and electricity management.

Utility types:

- Water.
- Electricity.
- Other configurable utilities.

Support two meter configurations:

1. Individual meter: each room has its own meter.
2. Shared meter: multiple rooms share a meter with a defined allocation method.

Meter information includes:

- Meter identifier.
- Utility type.
- Property.
- Room or allocation group.
- Installation date.
- Meter status.

Support utility pricing configurations:

- Price per unit / rate.
- Unit of measurement (e.g. kWh, m³, per person/headcount, per room/month).
- Effective start date.
- Effective end date.
- Property-specific pricing.

Water Pricing Models (គំរូនៃការគិតថ្លៃទឹកស្អាត):
1. **Metered Volume (គិតតាមកុងទ័រជាក់ស្តែង)**: $ / m³ ឬ ៛ / m³ (ឧ. $0.60/m³ ឬ 2,500 ៛/m³) ដោយកត់លេខកុងទ័រ (Current - Previous) × Rate។
2. **Per Person / Headcount (គិតតាមចំនួនមនុស្សស្នាក់នៅ)**: ៛ ឬ $ ក្នុង ១ នាក់/ខែ (ឧ. 8,000 ៛ ឬ 10,000 ៛/នាក់/ខែ) ដោយយកចំនួនអ្នកស្នាក់នៅក្នុងបន្ទប់ × តម្លៃក្នុង ១ នាក់ (មិនចាំបាច់មានកុងទ័រទឹកឡើយ)។
3. **Flat Rate per Room (គិតម៉ៅដាច់តាមបន្ទប់)**: តម្លៃថេរប្រចាំបន្ទប់ (ឧ. $5/បន្ទប់/ខែ ឬ 20,000 ៛/បន្ទប់/ខែ)។

Never overwrite historical utility rates.

### 4.8 Meter Reading Management

Meter readings must be recorded by billing period.

Lifecycle & Contract Binding (វដ្តជីវិតកត់ត្រាទឹក-ភ្លើងត្រូវភ្ជាប់ជាមួយកិច្ចសន្យាជួល):
- Auto-creation upon move-in: When a tenant rents a room (active contract created), the room utility tracking is automatically initiated with move-in initial readings.
- Billing Cycle: Meter readings are recorded at the end of each month when the landlord/staff collects monthly rent and utility charges.
- Active Tenants Only (បង្ហាញតែបន្ទប់មានអ្នកជួល): Only currently occupied rooms with ACTIVE rental contracts are displayed on `/utilities` for monthly readings. When a tenant moves out or the contract is terminated/expired, the vacant room must NOT be shown in the `/utilities` monthly reading view.

Each reading should include:

- Meter.
- Billing period.
- Previous reading.
- Current reading.
- Consumption.
- Reading date.
- Recorded by.
- Optional photo evidence.

Calculation:

Consumption = Current Reading - Previous Reading

Utility Charge = Consumption × Applicable Rate

Validation:

- Current reading cannot normally be lower than previous reading.
- Duplicate readings for the same meter and billing period must be prevented.
- Previous readings should be retrieved from valid historical meter records.
- Meter replacements and rollover must be handled explicitly.
- Meter reading history must be preserved.

For shared meters, record the main meter reading separately from the room-level consumption allocation.

Support configurable allocation methods, such as:

- Equal allocation.
- Room-specific allocation.
- Percentage-based allocation.
- Sub-meter allocation.

Do not assume that every property uses the same allocation method.

### 4.9 Monthly Billing Management

Monthly billing combines applicable charges into invoices.

Possible invoice items:

- Monthly rent.
- Water charges.
- Electricity charges.
- Other utility charges.
- Maintenance charges.
- Service fees.
- Discounts.
- Previous outstanding balances.

Billing workflow:

1. Select property.
2. Select billing period.
3. Retrieve applicable rental contracts.
4. Retrieve meter readings.
5. Calculate utility consumption.
6. Apply historical utility rates.
7. Calculate rental charges.
8. Add applicable additional charges.
9. Apply discounts where permitted.
10. Calculate total amount.
11. Preview billing results.
12. Generate invoices.
13. Track invoice status.

Never generate duplicate invoices for the same contract and billing period without an explicit adjustment or revision workflow.

Support manual and bulk invoice generation.

### 4.10 Invoice Management

Invoices should include:

- Invoice number.
- Tenant.
- Property.
- Room.
- Billing period.
- Issue date.
- Due date.
- Invoice items.
- Total amount.
- Paid amount.
- Outstanding amount.
- Status.

Invoice statuses:

- Draft.
- Issued.
- Partially Paid.
- Paid.
- Overdue.
- Void.

Financial calculations:

Outstanding Amount = Total Amount - Allocated Payments

Invoices must preserve historical financial information.

Once issued, invoice changes should use an adjustment, credit note, or controlled revision process rather than silently overwriting the original invoice.

### 4.11 Payment Management

Support:

- Cash.
- Bank transfer.
- ABA.
- KHQR.
- Other payment methods.

A payment should contain:

- Payment number.
- Tenant.
- Payment date.
- Amount.
- Payment method.
- Transaction reference.
- Received by.
- Notes.
- Receipt information.

Support:

- Full payments.
- Partial payments.
- Multiple payments against one invoice.
- One payment allocated across multiple invoices when appropriate.
- Unallocated payment balances.
- Payment history.

Use payment allocation records to track which invoices a payment settles.

Do not assume one payment always belongs to one invoice.

Avoid deleting confirmed payments. Use reversal or refund records to correct financial mistakes.

### 4.12 Expenses Management

Track expenses related to properties.

Categories may include:

- Maintenance.
- Water supply.
- Electricity.
- Cleaning.
- Staff salaries.
- Building operations.
- Other expenses.

Record:

- Property.
- Expense category.
- Description.
- Amount.
- Date.
- Receipt attachment.
- Recorded by.

### 4.13 Maintenance Management

Track maintenance requests.

Information includes:

- Property.
- Room.
- Tenant.
- Description.
- Priority.
- Assigned staff.
- Request date.
- Completion date.
- Maintenance cost.
- Attachments.

Statuses:

- Pending.
- In Progress.
- Completed.
- Cancelled.

### 4.14 Reports

Provide reports for:

- Rental income.
- Water revenue.
- Electricity revenue.
- Expenses.
- Net income.
- Outstanding balances.
- Payment history.
- Occupancy rates.
- Property performance.
- Owner financial summaries.

All reports must use accurate financial records and respect user permissions.

Clearly distinguish invoiced amounts, collected payments, outstanding balances, and actual expenses.

---

## 5. User Roles and Permissions

Initial roles:

### Super Admin

- Manage the entire system.
- Manage users and roles.
- Access all authorized properties.
- Manage global configurations.

### Property Manager

- Manage assigned properties.
- Manage buildings and rooms.
- Manage tenants and contracts.
- Manage billing and payments.
- Manage maintenance.

### Property Owner

- View owned properties.
- View rental income.
- View expenses.
- View payment reports.
- View property performance.

### Staff

- Perform assigned operational tasks.
- Record meter readings.
- Create invoices when authorized.
- Record payments when authorized.
- Handle maintenance requests.

### Tenant

- View personal rental information.
- View contracts.
- View invoices.
- View payment history.
- View utility readings where permitted.
- Access personal documents.

Authorization must be checked on the backend.

Never trust frontend role checks as the only security mechanism.

---

## 6. Important Business Rules

1. A property may have multiple owners.
2. An owner may have multiple properties.
3. A property may contain multiple buildings.
4. A building may contain multiple floors.
5. A floor may contain multiple rooms.
6. A room may have multiple historical tenants.
7. A tenant may have multiple historical rental contracts.
8. A room must not have conflicting active contracts.
9. A room may have individual or shared utility meters.
10. Utility rates must preserve historical values.
11. Meter readings must preserve historical records.
12. Invoices must preserve their original financial information.
13. Payments must support partial allocation.
14. Payment reversals must preserve audit history.
15. Outstanding balances must be calculated accurately.
16. All financial amounts must use appropriate decimal or integer-based monetary representations.
17. Currency must be explicitly identified.
18. Billing periods must use consistent date and timezone rules.
19. Every sensitive financial action must have an audit trail.
20. Data belonging to one owner or organization must not be accessible to unauthorized users.
21. Utilities Life-Cycle & Contract Binding: Utility meter reading tracking for a room is automatically initiated when an active rental contract is created (move-in initial reading). Meter readings are recorded monthly at the end of each billing cycle for rent/fee collection. Crucially, on the `/utilities` monthly readings page, ONLY rooms with currently ACTIVE rental contracts are displayed. When a tenant moves out or the contract is terminated/expired, vacant rooms must NOT be shown in the monthly utility reading view.

---

## 7. Database Design Principles

Use relational database design with **Cloudflare D1 (Serverless SQLite)** and **Drizzle ORM (`drizzle-orm/d1`, dialect: `sqlite`)**.

### 7.1 Database Engine & Architecture
- **Engine:** Cloudflare D1 (Serverless SQLite at the Edge).
- **ORM:** Drizzle ORM with `sqlite` dialect.
- **Do NOT use MySQL or `mysql2`:** The project has been fully migrated to Cloudflare D1. Never install or reintroduce MySQL drivers.
- **Cloudflare Binding:** Bound as `DB` in `wrangler.toml` and accessed in Nitro/Nuxt handlers via `useDrizzle(event)` from `server/database/index.ts`.
- **Local Development:** Wrangler manages the local SQLite database under `.wrangler/state/v3/d1` with zero external database server requirements.

### 7.2 Schema & Data Integrity Rules
- Use primary keys (`text('id').primaryKey().$defaultFn(() => crypto.randomUUID())` or auto-incrementing integer).
- Use foreign keys with cascade/set null rules where appropriate.
- Add indexes on frequently queried foreign keys and search fields.
- Add unique constraints where necessary (e.g., duplicate contract periods, unique meter numbers).
- Use database transactions (or D1 batch executions `db.batch([...])`) for operations modifying multiple related financial or operational records.
- Preserve historical records: Never overwrite historical billing, invoice items, or utility rates.
- Maintain `created_at` and `updated_at` timestamps (`integer({ mode: 'timestamp' })` or ISO text).
- Track `created_by` and `updated_by` for financial operations.

Important relationships:

- Users -> Roles
- Owners <-> Properties
- Properties -> Buildings
- Buildings -> Floors
- Floors -> Rooms
- Rooms -> Contracts
- Tenants -> Contracts
- Rooms -> Utility Meters
- Utility Meters -> Meter Readings
- Contracts -> Invoices
- Invoices -> Invoice Items
- Payments -> Payment Allocations
- Properties -> Expenses
- Properties / Rooms -> Maintenance Requests

The actual schema should be reviewed before implementation.

Do not create all database tables blindly without checking the required business relationships.

---

## 8. Architecture and Code Organization

Keep code modular.

Separate:

- Database models and schemas.
- API routes.
- Business services.
- Validation.
- Authentication.
- Authorization.
- Shared utilities.
- Frontend components.
- Frontend pages.
- State management.

Business logic should not be duplicated across API routes and frontend components.

Use service-layer functions for important operations such as:

- Contract creation.
- Meter reading calculations.
- Monthly billing.
- Invoice generation.
- Payment allocation.
- Payment reversal.
- Financial reporting.

---

## 9. Security and Data Integrity

- Validate every API request.
- Authenticate protected endpoints.
- Authorize every property-related operation.
- Prevent cross-owner data access.
- Protect sensitive tenant information.
- Never expose private documents publicly.
- Validate file uploads.
- Use secure password hashing.
- Maintain audit logs.
- Prevent duplicate financial transactions.
- Use transactions for financial operations.
- Never rely on client-provided totals for financial calculations.

---

## 10. AI Agent Working Instructions

### 10.1 Communication & Language (ភាសាក្នុងការឆ្លើយតប)

- **រាល់ការសន្ទនា និងឆ្លើយតបទាំងអស់ត្រូវធ្វើឡើងជាភាសាខ្មែរ (Khmer Language)** ជានិច្ច លើកលែងតែ user បានបញ្ជាក់ភាសាផ្សេង។
- ឈ្មោះ files, code snippets, database schemas, shell commands និងពាក្យបច្ចេកទេស (Technical terms) រក្សាទុកជាភាសាដើម (English) ឲ្យបានត្រឹមត្រូវ។

### 10.2 Project Identity & Branding (អត្តសញ្ញាណគម្រោង និង Logo)

- **Official Name:** ឈ្មោះផ្លូវការនៃគម្រោងគឺ **SmartRent** (ហាមប្រើ ឬហៅច្រឡំជា RentFlow ឬ Rently ជាដាច់ខាត)។
- **Logo Design Rule:**
  - Logo របស់ SmartRent គឺជារូប **Icon-Only Mark សុទ្ធសាធ** (គ្មានអក្សរបង្កប់ក្នុងរូប Logo ឡើយ)។
  - ទម្រង់និមិត្តសញ្ញា៖ ជា **Rental Key Tag / Price Tag** បញ្ឆិត ៣៥ ដឺក្រេ ដែលមានឆ្លាក់រូប **House Silhouette Cutout** (ដំបូល, បង្អួច ៤ ផ្ទាំង, បំពង់ផ្សែង និងទ្វាររាងកោង) ព្រមទាំងមាន **Key Ring Loop** នៅផ្នែកខាងលើ។
  - ពណ៌អត្តសញ្ញាណ៖ Gradient **Emerald Green (#10B981)** ទៅ **Teal / Cyan (#0284C7)**។
  - Logo Component និងឯកសារផ្លូវការ៖ [AppLogo.vue](file:///d:/1code/Rental%20&%20Property%20Management%20System/app/components/ui/AppLogo.vue) និង [public/logo.svg](file:///d:/1code/Rental%20&%20Property%20Management%20System/public/logo.svg)។

### 10.3 Database & Cloud Infrastructure (Cloudflare D1 & Pages)

- **Primary Database:** **Cloudflare D1 (Serverless SQLite)** via Drizzle ORM (`drizzle-orm/d1`, dialect: `sqlite`).
- **Strict No-MySQL Rule:** The project has migrated from MySQL to Cloudflare D1. Never install `mysql2` or reintroduce MySQL drivers/connections.
- **Accessing Database in Server Handlers:**
  - Import `useDrizzle` from `~/server/database/index.ts` (e.g. `const db = useDrizzle(event)`).
  - The database binding is provided by Cloudflare runtime via `event.context.cloudflare.env.DB`.
- **Database & Migration Commands:**
  - `npm run db:test` — Verify connection to local D1 instance.
  - `npm run db:generate` — Generate SQLite migration files into `./drizzle`.
  - `npm run db:migrate:local` — Apply migrations to local Wrangler D1 database.
  - `npm run db:migrate:remote` — Apply migrations to production Cloudflare D1 database.
- **Deployment Platform:** Cloudflare Pages with Nitro preset `cloudflare-pages`.

### 10.4 Development Strategy: UI Prototyping First, then Backend API (យុទ្ធសាស្ត្រអភិវឌ្ឍន៍៖ ធ្វើ UI គំរូជាមុន រួចទើបបន្ត Backend API)

- **Stage 1 — High-Fidelity UI Prototyping (ដំណាក់កាលទី ១៖ ធ្វើ UI គំរូជាមុន):**
  - Design and build comprehensive, realistic, and interactive UI page prototypes using `shadcn-vue`, Tailwind CSS, Lucide icons, and rich sample data directly inside the Vue components.
  - Implement full layout structures: metric cards, data tables, filter bars, search inputs, status badges, forms, and action dialogs (Modals/Drawers).
  - Allow the user to preview, click, test, and provide feedback on the user experience and business workflows in the browser before writing database tables or API logic.
  - Mock data is explicitly permitted and encouraged during this UI prototyping stage to create realistic data representations.

- **Stage 2 — Backend API & Cloudflare D1 Integration (ដំណាក់កាលទី ២៖ បន្តធ្វើ Backend API និង Database):**
  - Once the UI prototype for a page/module is approved by the user, proceed to backend implementation:
    1. Define Drizzle ORM SQLite schema in `server/database/schema/`.
    2. Generate and apply D1 migrations (`npm run db:generate` and `npm run db:migrate:local`).
    3. Build Nitro API route handlers in `server/api/` with Zod validation.
    4. Connect frontend components to real endpoints using `useFetch` or `@tanstack/vue-query`.
    5. Completely remove sample mock data from the UI components once connected to real APIs.

Before implementing a feature:

1. Read this AGENTS.md.
2. Read relevant documentation under docs/.
3. Inspect the existing project structure.
4. Understand existing database models.
5. Identify affected modules and relationships.
6. Check whether similar functionality already exists.
7. Propose an implementation plan for complex changes.

During implementation:

- Follow existing coding conventions.
- Reuse existing utilities and components.
- Avoid unnecessary dependencies.
- Keep TypeScript types accurate.
- Avoid using `any` unless genuinely necessary.
- Handle errors explicitly.
- Add appropriate validation.
- Preserve existing working functionality.
- Never use mock fallback data or fake API return data; real APIs must connect to actual backend services and never return mock data (mock data is strictly permitted for pure UI prototyping only).
- Strict UI Component First: ALWAYS inspect ~/components/ui and ~/components/<module>/ before creating or styling any UI. Never write raw <button> or native <select>. Always use <Button>, <AppSelect>, <AppTabs>, <Dialog>, and reka-ui primitives.

After implementation:

- Run relevant tests.
- Run type checking.
- Run linting when available.
- Check database migrations.
- Verify important business rules.
- Summarize changed files.
- Explain any assumptions or unresolved decisions.

Do not silently change existing business rules.

If a requirement is ambiguous and affects financial calculations, ownership, billing, payments, or permissions, ask for clarification before implementing it.

---

## 11. Development Priority

Implement the project incrementally following the **UI Prototyping First Strategy**:
For each module below:
1. **Step A (UI Prototype First):** Design and review the interactive UI prototype using `shadcn-vue` and realistic sample data.
2. **Step B (Backend & D1 Integration):** Once the user approves the UI layout, build the backend APIs, Cloudflare D1 schema, and connect real data.

Recommended phases:

### Phase 1 — Foundation

- Project setup.
- Authentication.
- Users and roles.
- Owner management.
- Property management.

### Phase 2 — Property Operations

- Buildings.
- Floors.
- Rooms.
- Tenant management.
- Rental contracts.

### Phase 3 — Utilities

- Utility meters.
- Utility rates.
- Meter readings.
- Shared meter allocation.

### Phase 4 — Financial Management

- Monthly billing.
- Invoice generation.
- Payments.
- Payment allocations.
- Receipts.

### Phase 5 — Operations

- Expenses.
- Maintenance.
- Documents.
- Notifications.

### Phase 6 — Reporting

- Financial reports.
- Occupancy reports.
- Owner reports.
- Analytics.

### Phase 7 — Optimization

- Security review.
- Performance.
- Testing.
- Audit logs.
- Responsive improvements.

---

## 12. Final Instruction

SmartRent should be developed as a reliable, extensible property management platform.

Always prioritize:

1. Correct business workflows.
2. Accurate financial calculations.
3. Data integrity.
4. Security and authorization.
5. Maintainable architecture.
6. Good user experience.

UI/UX decisions are delegated to the AI Agent unless the user explicitly provides design requirements.

Do not assume that a suggested UI design is a mandatory specification.

The goal is to build a functional, secure, and scalable property management system.
