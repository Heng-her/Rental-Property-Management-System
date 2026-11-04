# SmartRent UI Component & Library Standards

## Core Mandate: Always Use Project UI Components & Reka UI (ហាម Rebuild UI ដោយប្រើ Raw Native HTML)

The project includes an established, high-quality UI component library in `~/components/ui` built on top of **`reka-ui`**, **Tailwind CSS**, **`@lucide/vue`**, and **`class-variance-authority`**.

Whenever creating, modifying, or refactoring ANY user interface in SmartRent, **YOU MUST ALWAYS USE THESE UI COMPONENTS**. Never write raw native HTML elements or reinvent styling from scratch when an equivalent component exists.

---

## 1. Component Reference Directory

| UI Pattern | Project Component | Location | Never Use (Forbidden) |
| :--- | :--- | :--- | :--- |
| **Buttons** | `<Button>` / `<AppButton>` | `~/components/ui/button/Button.vue` | Raw `<button>` with custom Tailwind |
| **Badges & Status Tags** | `<Badge>` | `~/components/ui/badge/Badge.vue` | Raw `<span class="rounded-full bg-...">` |
| **Cards & Containers** | `<Card>`, `<CardHeader>`, `<CardTitle>`, `<CardDescription>`, `<CardContent>`, `<CardFooter>` | `~/components/ui/card/` | Ad-hoc card containers where standard card structure applies |
| **Dialogs & Modals** | `<Dialog>`, `<DialogContent>`, `<DialogHeader>`, `<DialogTitle>`, `<DialogDescription>`, `<DialogFooter>` | `~/components/ui/dialog/` | Raw inline modal divs, native `<dialog>` |
| **Dropdown Menus** | `<DropdownMenu>`, `<DropdownMenuTrigger>`, `<DropdownMenuContent>`, `<DropdownMenuItem>`, `<DropdownMenuSeparator>` | `~/components/ui/dropdown-menu/` | Custom dropdown menus made with raw `<div>` and click listeners |
| **Inputs** | `<Input>` | `~/components/ui/input/Input.vue` | Raw `<input>` tags missing standard design tokens |
| **Popovers** | `<Popover>`, `<PopoverTrigger>`, `<PopoverContent>` | `~/components/ui/popover/` | Custom floating popups or tooltips with absolute positioning |
| **Selects & Pickers** | `<AppSelect>`, `<Select>`, `<SelectTrigger>`, `<SelectContent>`, `<SelectItem>` | `~/components/ui/AppSelect.vue`, `~/components/ui/select/` | Raw native `<select>` element |
| **Tables** | `<Table>`, `<TableHeader>`, `<TableBody>`, `<TableRow>`, `<TableHead>`, `<TableCell>`, `<TableEmpty>` | `~/components/ui/table/` | Raw `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>`, `<td>` with ad-hoc classes |
| **Navigation Tabs** | `<AppTabs>` | `~/components/ui/AppTabs.vue` | Manual rows of `<button>` tags with ternary classes |

---

## 2. Detailed Guidelines for Each Component

### 2.1 Buttons (`<Button>`)
- **ALWAYS** use `<Button>` or `<AppButton>`.
- **Variants:** `variant="primary" | "secondary" | "outline" | "ghost" | "link" | "destructive" | "danger" | "subtle-primary" | "subtle-destructive" | "subtle-secondary"`.
- **Sizes:** `size="xs" | "sm" | "md" | "icon-xs" | "icon-sm" | "icon"`.
- **Props:** `:loading="boolean"`, `:disabled="boolean"`, `:icon="LucideIcon"`.
- **Rule:** Never write `<button>` with inline classes for action buttons, links, icon buttons, or switcher toggles.

### 2.2 Badges (`<Badge>`)
- **ALWAYS** use `<Badge>` for status labels (e.g. Occupied, Available, Paid, Pending, Reserved, Maintenance).
- **Variants:**
  - Solid: `variant="default" | "secondary" | "destructive" | "success" | "warning" | "info"`.
  - Outline (Soft): `variant="outlineSuccess" | "outlineWarning" | "outlineDestructive" | "outlineInfo" | "outline"`.
- **Rule:** Never write custom colored pill `<span>` tags with ad-hoc padding and borders when `<Badge>` can be used.

### 2.3 Cards (`<Card>`)
- Use `<Card>`, `<CardHeader>`, `<CardTitle>`, `<CardDescription>`, `<CardContent>`, `<CardFooter>` for self-contained UI blocks, dashboard widgets, and summary sections.
- Ensures consistent borders (`border-slate-200`), background, shadow (`shadow-2xs` / `shadow-sm`), and rounded corners (`rounded-2xl`).

### 2.4 Dialogs & Modals (`<Dialog>`)
- Use `<Dialog>`, `<DialogContent>`, `<DialogHeader>`, `<DialogTitle>`, `<DialogDescription>`, `<DialogFooter>`.
- **Modular Rule:** Extract page-specific modals (forms, detail views, deletion confirmations) into dedicated reusable components in `~/components/<module>/` (e.g., `~/components/properties/PropertyDialog.vue`, `RoomDialog.vue`, `DeleteConfirmDialog.vue`).
- **Dual-Mode Rule:** Never duplicate modals for "Add" and "Edit" of the same entity — consolidate into a single dual-mode component using `isEdit` conditional behavior.
- **Rule:** Never write inline modals larger than 10 lines directly in page views.

### 2.5 Dropdown Menus (`<DropdownMenu>`)
- Use `<DropdownMenu>`, `<DropdownMenuTrigger>`, `<DropdownMenuContent>`, `<DropdownMenuItem>`, `<DropdownMenuSeparator>`, `<DropdownMenuGroup>`.
- Built on `reka-ui` DropdownMenu primitive with full keyboard navigation and accessible focus management.
- **Rule:** Never build custom toggle menus with `showMenu = !showMenu` and manual `v-if` divs.

### 2.6 Form Inputs (`<Input>`)
- Use `<Input>` from `~/components/ui/input/Input.vue` for text, email, number, and search inputs.
- Supports two-way `v-model` binding and consistent height, borders, ring states, and focus behavior.

### 2.7 Popovers (`<Popover>`)
- Use `<Popover>`, `<PopoverTrigger>`, `<PopoverContent>`.
- Built on `reka-ui` Popover primitive with auto-placement, collision handling, and outside-click dismiss.
- **Rule:** Never build floating popup containers with manual absolute positioning and window click listeners.

### 2.8 Selects & Dropdowns (`<AppSelect>` / `<Select>`)
- Use `<AppSelect>` from `~/components/ui/AppSelect.vue` for easy `{ label, value }` dropdowns.
- Or use shadcn `<Select>`, `<SelectTrigger>`, `<SelectValue>`, `<SelectContent>`, `<SelectItem>`.
- **Rule:** Never use the native HTML `<select>` tag.

### 2.9 Tables (`<Table>`)
- Use `<Table>`, `<TableHeader>`, `<TableBody>`, `<TableRow>`, `<TableHead>`, `<TableCell>`, `<TableEmpty>`.
- Provides consistent hover states (`hover:bg-slate-50/80`), padding, borders, typography, and empty state support.
- **Rule:** Never write raw `<table>` with ad-hoc classes.

### 2.10 Navigation Tabs (`<AppTabs>`)
- Use `<AppTabs>` from `~/components/ui/AppTabs.vue`.
- Accepts `:items="tabItems"` and `v-model="activeTab"`.
- Supports variants: `variant="pill" | "underline"`.
- Supports badges and custom slots (`#item`, `#icon`, `#label`, `#badge`).

---

## 3. Headless Primitives via `reka-ui`

The project uses **`reka-ui`** as its headless UI engine.
Whenever implementing any interactive component that is not yet in `~/components/ui` (such as Accordion, Tooltip, Collapsible, Slider, Switch, RadioGroup):
- **ALWAYS** check and import the corresponding primitive from `reka-ui`.
- Never write manual DOM click listeners, focus traps, or custom keyboard handlers.
