<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Receipt,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  CreditCard,
  Printer,
  Eye,
  MoreVertical,
  Edit,
  Trash2,
  Ban,
  DollarSign,
  Calendar,
  Building2,
  DoorOpen,
  ArrowRight,
  TrendingUp,
  FileSpreadsheet,
  LayoutGrid,
  List,
  User
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import AppSelect from '~/components/ui/AppSelect.vue'
import AppTabs, { type TabItem } from '~/components/ui/AppTabs.vue'
import Input from '~/components/ui/input/Input.vue'
import TelegramButton from '~/components/ui/TelegramButton.vue'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter
} from '~/components/ui/card'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator
} from '~/components/ui/dropdown-menu'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableEmpty
} from '~/components/ui/table'
import InvoiceDialog from '~/components/invoices/InvoiceDialog.vue'
import InvoicePaymentDialog from '~/components/invoices/InvoicePaymentDialog.vue'
import type { Invoice, InvoicePaymentRecord, InvoiceStatus } from '~/types/invoice'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'ការគ្រប់គ្រងវិក្កយបត្រ (Invoices) - SmartRent'
})

// Dialog States
const isCreateDialogOpen = ref(false)
const isPaymentDialogOpen = ref(false)
const selectedInvoiceForEdit = ref<Invoice | null>(null)
const selectedInvoiceForPayment = ref<Invoice | null>(null)
const toastMessage = ref<string | null>(null)

// View Mode (Grid cards vs Table)
const viewMode = ref<'table' | 'grid'>('grid')

function showToast(msg: string) {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = null
  }, 3500)
}

// Filters State
const selectedMonth = ref<string>('2026-11')
const selectedProperty = ref<string>('all')
const selectedStatus = ref<string>('all')
const searchQuery = ref<string>('')

const propertyOptions = [
  { label: 'អចលនទ្រព្យទាំងអស់ (All Properties)', value: 'all' },
  { label: 'Sunrise Luxury Apartment', value: 'prop-01' },
  { label: 'BKK1 Modern Studio', value: 'prop-02' },
  { label: 'Sensok Green Villa', value: 'prop-03' }
]

const monthOptions = [
  { label: 'ខែ វិច្ឆិកា 2026', value: '2026-11' },
  { label: 'ខែ តុលា 2026', value: '2026-10' },
  { label: 'ខែ កញ្ញា 2026', value: '2026-09' },
  { label: 'ខែទាំងអស់ (All Months)', value: 'all' }
]

const statusTabs = computed<TabItem[]>(() => [
  { value: 'all', label: 'ទាំងអស់ (All)' },
  { value: 'Issued', label: 'បានចេញ (Issued)' },
  { value: 'Partially Paid', label: 'បង់មួយចំនួន (Partial)' },
  { value: 'Paid', label: 'បានបង់រួច (Paid)' },
  { value: 'Overdue', label: 'ហួសកំណត់ (Overdue)' },
  { value: 'Draft', label: 'ព្រាង (Draft)' }
])

// Mock Initial Invoices List
const invoices = ref<Invoice[]>([
  {
    id: 'INV-202611-001',
    invoiceNumber: 'INV-202611-001',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    propertyAddress: 'ផ្លូវ ២៧១ សង្កាត់បឹងទំពុន ខណ្ឌមានជ័យ រាជធានីភ្នំពេញ',
    propertyPhone: '+855 12 889 977',
    roomId: 'room-101',
    roomNumber: 'A-101',
    floorNumber: 1,
    tenantId: 'TNT-001',
    tenantName: 'សុខ ចាន់ដារ៉ា (Sok Chandara)',
    tenantPhone: '012 889 977',
    billingPeriod: '2026-11',
    issueDate: '2026-11-01',
    dueDate: '2026-11-05',
    items: [
      { id: '1', description: 'ថ្លៃជួលបន្ទប់ A-101 (Rent)', type: 'rent', quantity: 1, unitPrice: 280, amount: 280 },
      { id: '2', description: 'ថ្លៃភ្លើង (Electricity 120 kWh @ $0.25)', type: 'electricity', quantity: 120, unitPrice: 0.25, unitName: 'kWh', prevReading: 1050, currentReading: 1170, amount: 30 },
      { id: '3', description: 'ថ្លៃទឹក (Water 8 m³ @ $0.60)', type: 'water', quantity: 8, unitPrice: 0.6, unitName: 'm³', prevReading: 142, currentReading: 150, amount: 4.8 },
      { id: '4', description: 'សេវាសំរាម និងអនាម័យ (Trash)', type: 'trash', quantity: 1, unitPrice: 3, amount: 3 },
      { id: '5', description: 'សេវា Wi-Fi (High-Speed Internet)', type: 'wifi', quantity: 1, unitPrice: 5, amount: 5 }
    ],
    subtotal: 322.8,
    discountAmount: 0,
    totalAmount: 322.8,
    paidAmount: 0,
    outstandingAmount: 322.8,
    status: 'Issued',
    createdAt: '2026-11-01T08:00:00Z'
  },
  {
    id: 'INV-202611-002',
    invoiceNumber: 'INV-202611-002',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    propertyAddress: 'ផ្លូវ ២៧១ សង្កាត់បឹងទំពុន ខណ្ឌមានជ័យ រាជធានីភ្នំពេញ',
    propertyPhone: '+855 12 889 977',
    roomId: 'room-102',
    roomNumber: 'A-102',
    floorNumber: 1,
    tenantId: 'TNT-002',
    tenantName: 'លី ម៉េងហុង (Ly Menghong)',
    tenantPhone: '098 765 432',
    billingPeriod: '2026-11',
    issueDate: '2026-11-01',
    dueDate: '2026-11-05',
    items: [
      { id: '1', description: 'ថ្លៃជួលបន្ទប់ A-102 (Rent)', type: 'rent', quantity: 1, unitPrice: 320, amount: 320 },
      { id: '2', description: 'ថ្លៃភ្លើង (Electricity 145 kWh @ $0.25)', type: 'electricity', quantity: 145, unitPrice: 0.25, unitName: 'kWh', prevReading: 2100, currentReading: 2245, amount: 36.25 },
      { id: '3', description: 'ថ្លៃទឹក (Water 10 m³ @ $0.60)', type: 'water', quantity: 10, unitPrice: 0.6, unitName: 'm³', prevReading: 310, currentReading: 320, amount: 6 },
      { id: '4', description: 'សេវាសំរាម (Trash)', type: 'trash', quantity: 1, unitPrice: 3, amount: 3 }
    ],
    subtotal: 365.25,
    discountAmount: 0,
    totalAmount: 365.25,
    paidAmount: 365.25,
    outstandingAmount: 0,
    status: 'Paid',
    createdAt: '2026-11-01T08:05:00Z'
  },
  {
    id: 'INV-202611-003',
    invoiceNumber: 'INV-202611-003',
    propertyId: 'prop-02',
    propertyName: 'BKK1 Modern Studio',
    propertyAddress: 'ផ្លូវ ៥៧ សង្កាត់បឹងកេងកង ១ ខណ្ឌបឹងកេងកង រាជធានីភ្នំពេញ',
    propertyPhone: '+855 10 334 556',
    roomId: 'room-201',
    roomNumber: 'B-201',
    floorNumber: 2,
    tenantId: 'TNT-003',
    tenantName: 'ជា សុវណ្ណារ៉ា (Chea Sovannara)',
    tenantPhone: '010 334 556',
    billingPeriod: '2026-11',
    issueDate: '2026-11-01',
    dueDate: '2026-11-04',
    items: [
      { id: '1', description: 'ថ្លៃជួលបន្ទប់ B-201 (Rent)', type: 'rent', quantity: 1, unitPrice: 450, amount: 450 },
      { id: '2', description: 'ថ្លៃភ្លើង (Electricity 210 kWh @ $0.25)', type: 'electricity', quantity: 210, unitPrice: 0.25, unitName: 'kWh', prevReading: 5040, currentReading: 5250, amount: 52.5 },
      { id: '3', description: 'ថ្លៃទឹក (Water - 2 នាក់ @ $2.00)', type: 'water', quantity: 2, unitPrice: 2, unitName: 'នាក់', amount: 4 }
    ],
    subtotal: 506.5,
    discountAmount: 10,
    totalAmount: 496.5,
    paidAmount: 200,
    outstandingAmount: 296.5,
    status: 'Partially Paid',
    createdAt: '2026-11-01T08:10:00Z'
  },
  {
    id: 'INV-202610-015',
    invoiceNumber: 'INV-202610-015',
    propertyId: 'prop-03',
    propertyName: 'Sensok Green Villa',
    propertyAddress: 'ផ្លូវ ឧកញ៉ាទ្រីហេង សង្កាត់ភ្នំពេញថ្មី ខណ្ឌសែនសុខ',
    propertyPhone: '+855 77 112 233',
    roomId: 'room-v01',
    roomNumber: 'V-01',
    floorNumber: 1,
    tenantId: 'TNT-004',
    tenantName: 'ហេង វិសាល (Heng Visal)',
    tenantPhone: '077 112 233',
    billingPeriod: '2026-10',
    issueDate: '2026-10-01',
    dueDate: '2026-10-05',
    items: [
      { id: '1', description: 'ថ្លៃជួលផ្ទះ V-01 (Rent)', type: 'rent', quantity: 1, unitPrice: 650, amount: 650 },
      { id: '2', description: 'ថ្លៃភ្លើង (Electricity 340 kWh @ $0.25)', type: 'electricity', quantity: 340, unitPrice: 0.25, unitName: 'kWh', prevReading: 3100, currentReading: 3440, amount: 85 },
      { id: '3', description: 'ថ្លៃទឹក (Water 15 m³ @ $0.60)', type: 'water', quantity: 15, unitPrice: 0.6, unitName: 'm³', prevReading: 480, currentReading: 495, amount: 9 }
    ],
    subtotal: 744,
    discountAmount: 0,
    totalAmount: 744,
    paidAmount: 0,
    outstandingAmount: 744,
    status: 'Overdue',
    createdAt: '2026-10-01T08:00:00Z'
  }
])

// Filtered Invoices
const filteredInvoices = computed<Invoice[]>(() => {
  return invoices.value.filter((inv: Invoice) => {
    // Property
    if (selectedProperty.value !== 'all' && inv.propertyId !== selectedProperty.value) {
      return false
    }
    // Month
    if (selectedMonth.value && selectedMonth.value !== 'all' && inv.billingPeriod !== selectedMonth.value) {
      return false
    }
    // Status
    if (selectedStatus.value !== 'all' && inv.status !== selectedStatus.value) {
      return false
    }
    // Search
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase().trim()
      const matchNum = inv.invoiceNumber.toLowerCase().includes(q)
      const matchRoom = inv.roomNumber.toLowerCase().includes(q)
      const matchTenant = inv.tenantName.toLowerCase().includes(q)
      const matchPhone = inv.tenantPhone.toLowerCase().includes(q)
      if (!matchNum && !matchRoom && !matchTenant && !matchPhone) {
        return false
      }
    }
    return true
  })
})

// KPI Metrics
const totalInvoicedAmount = computed<number>(() => {
  return filteredInvoices.value
    .filter((inv: Invoice) => inv.status !== 'Void')
    .reduce((sum: number, inv: Invoice) => sum + inv.totalAmount, 0)
})

const totalCollectedAmount = computed<number>(() => {
  return filteredInvoices.value
    .filter((inv: Invoice) => inv.status !== 'Void')
    .reduce((sum: number, inv: Invoice) => sum + inv.paidAmount, 0)
})

const totalOutstandingAmount = computed<number>(() => {
  return filteredInvoices.value
    .filter((inv: Invoice) => inv.status !== 'Void')
    .reduce((sum: number, inv: Invoice) => sum + inv.outstandingAmount, 0)
})

const overdueCount = computed<number>(() => {
  return filteredInvoices.value.filter((inv: Invoice) => inv.status === 'Overdue').length
})

// Status Badge Styling Helper
function getStatusVariant(status: InvoiceStatus) {
  switch (status) {
    case 'Paid':
      return 'success'
    case 'Partially Paid':
      return 'warning'
    case 'Overdue':
      return 'destructive'
    case 'Void':
      return 'secondary'
    default:
      return 'outline'
  }
}

function getStatusLabel(status: InvoiceStatus) {
  switch (status) {
    case 'Paid':
      return 'បានបង់រួច (Paid)'
    case 'Partially Paid':
      return 'បង់មួយចំនួន (Partial)'
    case 'Overdue':
      return 'ហួសកំណត់ (Overdue)'
    case 'Void':
      return 'មោឃៈ (Void)'
    case 'Issued':
      return 'បានចេញ (Issued)'
    default:
      return 'ព្រាង (Draft)'
  }
}

// Handlers
function openCreateDialog() {
  selectedInvoiceForEdit.value = null
  isCreateDialogOpen.value = true
}

function openEditDialog(inv: Invoice) {
  selectedInvoiceForEdit.value = inv
  isCreateDialogOpen.value = true
}

function openPaymentDialog(inv: Invoice) {
  selectedInvoiceForPayment.value = inv
  isPaymentDialogOpen.value = true
}

function handleSaveInvoice(newInv: Invoice) {
  const idx = invoices.value.findIndex((i: Invoice) => i.id === newInv.id)
  if (idx !== -1) {
    invoices.value[idx] = newInv
    showToast(`បានកែសម្រួលវិក្កយបត្រ #${newInv.invoiceNumber} ដោយជោគជ័យ!`)
  } else {
    invoices.value.unshift(newInv)
    showToast(`បានបង្កើតវិក្កយបត្រថ្មី #${newInv.invoiceNumber} ដោយជោគជ័យ!`)
  }
}

function handlePaymentSubmit(payment: Omit<InvoicePaymentRecord, 'id'>) {
  const inv = invoices.value.find((i: Invoice) => i.id === payment.invoiceId)
  if (inv) {
    inv.paidAmount += payment.amount
    inv.outstandingAmount = Math.max(0, inv.totalAmount - inv.paidAmount)
    inv.status = inv.outstandingAmount <= 0 ? 'Paid' : 'Partially Paid'
    showToast(`បានកត់ត្រាការបង់ប្រាក់ចំនួន $${payment.amount.toFixed(2)} លើវិក្កយបត្រ #${inv.invoiceNumber}!`)
  }
}

function handleQuickMarkPaid(inv: Invoice) {
  inv.paidAmount = inv.totalAmount
  inv.outstandingAmount = 0
  inv.status = 'Paid'
  showToast(`វិក្កយបត្រ #${inv.invoiceNumber} ត្រូវបានសម្គាល់ថាបានបង់បង្គ្រប់!`)
}

function handleVoid(inv: Invoice) {
  const ok = confirm(`តើលោកអ្នកពិតជាចង់ទុកវិក្កយបត្រ #${inv.invoiceNumber} ជាមោឃៈ (Void) មែនទេ?`)
  if (!ok) return
  inv.status = 'Void'
  showToast(`វិក្កយបត្រ #${inv.invoiceNumber} ត្រូវបានទុកជាមោឃៈ (Void)`)
}
</script>

<template>
  <div class="space-y-5 sm:space-y-6">
    <!-- Toast Notification -->
    <div v-if="toastMessage"
      class="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
      <CheckCircle2 class="h-4 w-4 text-emerald-400" />
      <span>{{ toastMessage }}</span>
    </div>

    <!-- Page Header & Action Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3.5 sm:gap-4">
      <div>
        <div class="flex items-center gap-2.5">
          <div class="p-2 rounded-xl bg-indigo-50 text-indigo-700 shrink-0">
            <Receipt class="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div>
            <h1 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              ការគ្រប់គ្រងវិក្កយបត្រ (Invoices)
            </h1>
            <p class="text-[11px] sm:text-xs text-slate-500 mt-0.5">
              គ្រប់គ្រងការចេញវិក្កយបត្រ តាមដានការទូទាត់ប្រាក់ប្រចាំខែ និងប្រវត្តិជំពាក់
            </p>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
        <!-- Monthly Billing Batch Generator Link -->
        <Button variant="outline" size="sm"
          class="rounded-xl border-indigo-200 text-indigo-700 hover:bg-indigo-50 flex-1 sm:flex-none text-xs"
          @click="navigateTo('/billing')">
          <Calendar class="h-4 w-4 mr-1.5 shrink-0" />
          <span>គណនាវិក្កយបត្រ<span class="hidden md:inline">ប្រចាំខែ (Billing Workflow)</span></span>
        </Button>

        <!-- Create Single Invoice Button -->
        <Button variant="primary" size="sm" class="rounded-xl shadow-xs flex-1 sm:flex-none text-xs"
          @click="openCreateDialog">
          <Plus class="h-4 w-4 mr-1.5 shrink-0" />
          ចេញវិក្កយបត្រថ្មី
        </Button>
      </div>
    </div>

    <!-- KPI Summary Cards (Compact 2x2 grid on mobile, 4 cols on desktop) -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <!-- Total Invoiced -->
      <Card class="border-slate-200/80 shadow-2xs">
        <CardContent class="p-3 sm:p-4 flex items-center justify-between">
          <div class="space-y-0.5 sm:space-y-1">
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium truncate">ទឹកប្រាក់ចេញសរុប</p>
            <p class="text-base sm:text-xl font-bold font-mono text-slate-900">
              ${{ totalInvoicedAmount.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
            </p>
            <p class="text-[10px] sm:text-[11px] text-slate-400 truncate">វិក្កយបត្រ {{ filteredInvoices.length }}
              សន្លឹក</p>
          </div>
          <div
            class="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <Receipt class="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </CardContent>
      </Card>

      <!-- Total Collected -->
      <Card class="border-slate-200/80 shadow-2xs">
        <CardContent class="p-3 sm:p-4 flex items-center justify-between">
          <div class="space-y-0.5 sm:space-y-1">
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium truncate">ប្រមូលបានរួច</p>
            <p class="text-base sm:text-xl font-bold font-mono text-emerald-600">
              ${{ totalCollectedAmount.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
            </p>
            <p class="text-[10px] sm:text-[11px] text-emerald-600 font-medium truncate">
              {{ totalInvoicedAmount > 0 ? Math.round((totalCollectedAmount / totalInvoicedAmount) * 100) : 0 }}% នៃសរុប
            </p>
          </div>
          <div
            class="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 class="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </CardContent>
      </Card>

      <!-- Total Outstanding -->
      <Card class="border-slate-200/80 shadow-2xs">
        <CardContent class="p-3 sm:p-4 flex items-center justify-between">
          <div class="space-y-0.5 sm:space-y-1">
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium truncate">ប្រាក់នៅខ្វះ (Due)</p>
            <p class="text-base sm:text-xl font-bold font-mono text-rose-600">
              ${{ totalOutstandingAmount.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}
            </p>
            <p class="text-[10px] sm:text-[11px] text-rose-500 font-medium truncate">
              មិនទាន់ទូទាត់បង្គ្រប់
            </p>
          </div>
          <div
            class="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
            <DollarSign class="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </CardContent>
      </Card>

      <!-- Overdue Count -->
      <Card class="border-slate-200/80 shadow-2xs">
        <CardContent class="p-3 sm:p-4 flex items-center justify-between">
          <div class="space-y-0.5 sm:space-y-1">
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium truncate">ហួសកំណត់</p>
            <p class="text-base sm:text-xl font-bold font-mono text-amber-600">
              {{ overdueCount }} <span class="text-xs font-normal text-slate-500">បន្ទប់</span>
            </p>
            <p class="text-[10px] sm:text-[11px] text-amber-600 truncate">ត្រូវការដាស់តឿន</p>
          </div>
          <div
            class="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <Clock class="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Filter & Search Toolbar -->
    <Card class="border-slate-200/80 shadow-2xs">
      <CardContent class="p-3.5 sm:p-4 space-y-3.5">
        <div class="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <!-- Search Input -->
          <div class="relative flex-1">
            <Search class="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input v-model="searchQuery" placeholder="ស្វែងរកតាមលេខវិក្កយបត្រ, បន្ទប់, ឈ្មោះ, ឬលេខទូរស័ព្ទ..."
              class="pl-9 h-10 text-xs bg-slate-50/60" />
          </div>

          <!-- Property Filter -->
          <div class="w-full md:w-64">
            <AppSelect v-model="selectedProperty" :options="propertyOptions" placeholder="ជ្រើសរើសអចលនទ្រព្យ" />
          </div>

          <!-- Billing Month Filter (Reka UI AppSelect) -->
          <div class="w-full md:w-52">
            <AppSelect v-model="selectedMonth" :options="monthOptions" placeholder="ជ្រើសរើសវដ្តខែ..." />
          </div>
        </div>

        <!-- Status Filter Tabs and View Mode Switcher -->
        <div
          class="pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div class="overflow-x-auto no-scrollbar py-0.5">
            <AppTabs v-model="selectedStatus" :items="statusTabs" class="text-xs" />
          </div>

          <!-- View Mode Toggle -->
          <div
            class="flex items-center self-end sm:self-auto gap-1 border border-slate-200 bg-slate-100/80 p-0.5 rounded-lg shrink-0">
            <Button variant="ghost" size="icon-xs"
              :class="['h-7 w-7 rounded-md transition', viewMode === 'grid' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-slate-900']"
              title="ទិដ្ឋភាពប្រអប់ (Grid Cards)" @click="viewMode = 'grid'">
              <LayoutGrid class="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="icon-xs"
              :class="['h-7 w-7 rounded-md transition', viewMode === 'table' ? 'bg-white text-indigo-700 shadow-2xs' : 'text-slate-500 hover:text-slate-900']"
              title="ទិដ្ឋភាពតារាង (Table View)" @click="viewMode = 'table'">
              <List class="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>

    <!-- VIEW 1: GRID / CARD VIEW (Optimized for Mobile & Visual Overview) -->
    <div v-if="viewMode === 'grid'" class="space-y-4">
      <div v-if="filteredInvoices.length > 0" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4">
        <Card v-for="inv in filteredInvoices" :key="inv.id"
          class="border-slate-200/80 shadow-2xs hover:border-slate-300 transition-all duration-200 flex flex-col justify-between">
          <!-- Card Header -->
          <CardHeader class="p-4 pb-3 border-b border-slate-100 flex flex-row items-start justify-between space-y-0">
            <div class="space-y-0.5">
              <div class="flex items-center gap-2">
                <span class="font-bold font-mono text-slate-900 text-sm">បន្ទប់ {{ inv.roomNumber }}</span>
                <span class="text-slate-300">|</span>
                <NuxtLink :to="`/invoices/${inv.id}`"
                  class="font-mono text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1">
                  #{{ inv.invoiceNumber }}
                </NuxtLink>
              </div>
              <p class="text-[11px] text-slate-500 truncate max-w-[200px]">{{ inv.propertyName }}</p>
            </div>
            <Badge :variant="getStatusVariant(inv.status)" class="text-[10px] px-2 py-0.5 font-semibold shrink-0">
              {{ getStatusLabel(inv.status) }}
            </Badge>
          </CardHeader>

          <!-- Card Content -->
          <CardContent class="p-4 py-3 space-y-2.5 text-xs flex-1">
            <!-- Tenant info -->
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-1.5 truncate">
                <User class="h-3.5 w-3.5 text-slate-400 shrink-0" />
                <span class="font-medium text-slate-800 truncate">{{ inv.tenantName }}</span>
              </div>
              <TelegramButton :phone="inv.tenantPhone" size="xs" :show-label="false" />
            </div>

            <!-- Amount info box -->
            <div class="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60 space-y-1.5">
              <div class="flex justify-between items-center">
                <span class="text-slate-500">ទឹកប្រាក់សរុប៖</span>
                <span class="font-mono font-bold text-slate-900 text-sm">${{ inv.totalAmount.toFixed(2) }}</span>
              </div>
              <div class="flex justify-between items-center text-[11px]">
                <span class="text-slate-500">បានបង់ / នៅខ្វះ៖</span>
                <div class="font-mono text-right">
                  <span class="text-emerald-600 font-semibold">${{ inv.paidAmount.toFixed(2) }}</span>
                  <span v-if="inv.outstandingAmount > 0" class="text-rose-600 font-bold ml-1.5">
                    (ខ្វះ: ${{ inv.outstandingAmount.toFixed(2) }})
                  </span>
                </div>
              </div>
            </div>

            <!-- Dates -->
            <div class="flex items-center justify-between text-[11px] text-slate-500 pt-0.5">
              <span>វដ្តខែ៖ <strong class="font-mono text-slate-700">{{ inv.billingPeriod }}</strong></span>
              <span>ផុតកំណត់៖ <strong :class="inv.status === 'Overdue' ? 'text-rose-600 font-bold' : 'text-slate-700'"
                  class="font-mono">{{ inv.dueDate }}</strong></span>
            </div>
          </CardContent>

          <!-- Card Footer Actions -->
          <CardFooter class="p-3 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between gap-2">
            <Button variant="outline" size="xs"
              class="rounded-lg h-7 text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50"
              @click="navigateTo(`/invoices/${inv.id}`)">
              <Eye class="h-3.5 w-3.5 mr-1" />
              ពិនិត្យ / Print
            </Button>

            <div class="flex items-center gap-1">
              <Button v-if="inv.status !== 'Paid' && inv.status !== 'Void'" variant="ghost" size="icon-xs"
                class="rounded-lg text-emerald-600 hover:bg-emerald-50 h-7 w-7" title="កត់ត្រាការបង់ប្រាក់"
                @click="openPaymentDialog(inv)">
                <CreditCard class="h-3.5 w-3.5" />
              </Button>

              <DropdownMenu>
                <DropdownMenuTrigger as-child>
                  <Button variant="ghost" size="icon-xs" class="rounded-lg text-slate-400 hover:text-slate-700 h-7 w-7">
                    <MoreVertical class="h-3.5 w-3.5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" class="w-44 text-xs">
                  <DropdownMenuItem @click="navigateTo(`/invoices/${inv.id}`)">
                    <Printer class="h-3.5 w-3.5 mr-2 text-slate-500" />
                    បោះពុម្ពវិក្កយបត្រ
                  </DropdownMenuItem>
                  <DropdownMenuItem v-if="inv.status !== 'Paid' && inv.status !== 'Void'"
                    @click="handleQuickMarkPaid(inv)">
                    <CheckCircle2 class="h-3.5 w-3.5 mr-2 text-emerald-600" />
                    សម្គាល់ថាបានបង់បង្គ្រប់
                  </DropdownMenuItem>
                  <DropdownMenuItem v-if="inv.status !== 'Paid'" @click="openEditDialog(inv)">
                    <Edit class="h-3.5 w-3.5 mr-2 text-indigo-600" />
                    កែសម្រួលវិក្កយបត្រ
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem v-if="inv.status !== 'Void' && inv.status !== 'Paid'"
                    class="text-rose-600 focus:text-rose-600" @click="handleVoid(inv)">
                    <Ban class="h-3.5 w-3.5 mr-2" />
                    ទុកជាមោឃៈ (Void)
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardFooter>
        </Card>
      </div>

      <!-- Empty State for Grid -->
      <Card v-else class="border-slate-200/80 shadow-2xs py-12 text-center">
        <div class="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-2">
          <Receipt class="h-6 w-6" />
        </div>
        <p class="text-sm font-semibold text-slate-900">មិនមានវិក្កយបត្រត្រូវនឹងលក្ខខណ្ឌស្វែងរកទេ</p>
        <p class="text-xs text-slate-500 mt-1">សូមសាកល្បងផ្លាស់ប្តូរខែ ឬតម្រងស្វែងរករបស់អ្នក</p>
      </Card>
    </div>

    <!-- VIEW 2: TABLE VIEW (Optimized for Desktop) -->
    <Card v-else class="border-slate-200/80 shadow-2xs overflow-hidden">
      <div class="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow class="bg-slate-50/75 border-b border-slate-200">
              <TableHead class="w-36 text-xs font-semibold text-slate-700">លេខវិក្កយបត្រ</TableHead>
              <TableHead class="text-xs font-semibold text-slate-700">បន្ទប់ & អចលនទ្រព្យ</TableHead>
              <TableHead class="text-xs font-semibold text-slate-700">អ្នកជួល (Tenant)</TableHead>
              <TableHead class="text-xs font-semibold text-slate-700">វដ្តខែ (Period)</TableHead>
              <TableHead class="text-right text-xs font-semibold text-slate-700">ទឹកប្រាក់សរុប</TableHead>
              <TableHead class="text-right text-xs font-semibold text-slate-700">បានបង់ / នៅខ្វះ</TableHead>
              <TableHead class="text-xs font-semibold text-slate-700">ថ្ងៃផុតកំណត់</TableHead>
              <TableHead class="text-center text-xs font-semibold text-slate-700">ស្ថានភាព</TableHead>
              <TableHead class="text-right text-xs font-semibold text-slate-700 w-28">សកម្មភាព</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="inv in filteredInvoices" :key="inv.id" class="hover:bg-slate-50/60 transition-colors">
              <!-- Invoice Number -->
              <TableCell class="font-mono text-xs font-bold text-indigo-700">
                <NuxtLink :to="`/invoices/${inv.id}`" class="hover:underline flex items-center gap-1">
                  <Receipt class="h-3.5 w-3.5 shrink-0 text-indigo-500" />
                  #{{ inv.invoiceNumber }}
                </NuxtLink>
              </TableCell>

              <!-- Room & Property -->
              <TableCell>
                <div class="flex items-center gap-1.5">
                  <span class="font-bold text-slate-900 text-xs font-mono">បន្ទប់ {{ inv.roomNumber }}</span>
                </div>
                <div class="text-[11px] text-slate-500 truncate max-w-[180px]">
                  {{ inv.propertyName }}
                </div>
              </TableCell>

              <!-- Tenant Info -->
              <TableCell>
                <div class="font-semibold text-slate-800 text-xs">{{ inv.tenantName }}</div>
                <div class="flex items-center gap-2 mt-0.5">
                  <span class="text-[11px] text-slate-500 font-mono">{{ inv.tenantPhone }}</span>
                  <TelegramButton :phone="inv.tenantPhone" size="xs" :show-label="false" />
                </div>
              </TableCell>

              <!-- Period -->
              <TableCell class="font-mono text-xs text-slate-600">
                {{ inv.billingPeriod }}
              </TableCell>

              <!-- Total Amount -->
              <TableCell class="text-right font-mono text-xs font-bold text-slate-900">
                ${{ inv.totalAmount.toFixed(2) }}
              </TableCell>

              <!-- Paid / Outstanding -->
              <TableCell class="text-right font-mono text-xs">
                <div class="text-emerald-600 font-semibold">${{ inv.paidAmount.toFixed(2) }}</div>
                <div v-if="inv.outstandingAmount > 0" class="text-rose-600 font-bold text-[11px]">
                  ខ្វះ: ${{ inv.outstandingAmount.toFixed(2) }}
                </div>
                <div v-else class="text-slate-400 text-[10px]">
                  គ្រប់ចំនួន
                </div>
              </TableCell>

              <!-- Due Date -->
              <TableCell class="text-xs font-mono">
                <span :class="inv.status === 'Overdue' ? 'text-rose-600 font-bold' : 'text-slate-600'">
                  {{ inv.dueDate }}
                </span>
              </TableCell>

              <!-- Status Badge -->
              <TableCell class="text-center">
                <Badge :variant="getStatusVariant(inv.status)" class="text-[10px] px-2 py-0.5 font-semibold">
                  {{ getStatusLabel(inv.status) }}
                </Badge>
              </TableCell>

              <!-- Actions -->
              <TableCell class="text-right">
                <div class="flex items-center justify-end gap-1">
                  <!-- View / Print Link -->
                  <Button variant="ghost" size="icon-xs" class="rounded-lg text-slate-600 hover:text-indigo-600"
                    title="ពិនិត្យមើល និងបោះពុម្ព (View & Print)" @click="navigateTo(`/invoices/${inv.id}`)">
                    <Eye class="h-3.5 w-3.5" />
                  </Button>

                  <!-- Record Payment (if unpaid) -->
                  <Button v-if="inv.status !== 'Paid' && inv.status !== 'Void'" variant="ghost" size="icon-xs"
                    class="rounded-lg text-emerald-600 hover:bg-emerald-50" title="កត់ត្រាការបង់ប្រាក់ (Record Payment)"
                    @click="openPaymentDialog(inv)">
                    <CreditCard class="h-3.5 w-3.5" />
                  </Button>

                  <!-- Dropdown Menu -->
                  <DropdownMenu>
                    <DropdownMenuTrigger as-child>
                      <Button variant="ghost" size="icon-xs" class="rounded-lg text-slate-400 hover:text-slate-700">
                        <MoreVertical class="h-3.5 w-3.5" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" class="w-44 text-xs">
                      <DropdownMenuItem @click="navigateTo(`/invoices/${inv.id}`)">
                        <Printer class="h-3.5 w-3.5 mr-2 text-slate-500" />
                        បោះពុម្ពវិក្កយបត្រ
                      </DropdownMenuItem>

                      <DropdownMenuItem v-if="inv.status !== 'Paid' && inv.status !== 'Void'"
                        @click="handleQuickMarkPaid(inv)">
                        <CheckCircle2 class="h-3.5 w-3.5 mr-2 text-emerald-600" />
                        សម្គាល់ថាបានបង់បង្គ្រប់
                      </DropdownMenuItem>

                      <DropdownMenuItem v-if="inv.status !== 'Paid'" @click="openEditDialog(inv)">
                        <Edit class="h-3.5 w-3.5 mr-2 text-indigo-600" />
                        កែសម្រួលវិក្កយបត្រ
                      </DropdownMenuItem>

                      <DropdownMenuSeparator />

                      <DropdownMenuItem v-if="inv.status !== 'Void' && inv.status !== 'Paid'"
                        class="text-rose-600 focus:text-rose-600" @click="handleVoid(inv)">
                        <Ban class="h-3.5 w-3.5 mr-2" />
                        ទុកជាមោឃៈ (Void)
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>

            <!-- Empty State -->
            <TableEmpty v-if="filteredInvoices.length === 0" :colspan="9" class="py-12 text-center">
              <div
                class="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-2">
                <Receipt class="h-6 w-6" />
              </div>
              <p class="text-sm font-semibold text-slate-900">មិនមានវិក្កយបត្រត្រូវនឹងលក្ខខណ្ឌស្វែងរកទេ</p>
              <p class="text-xs text-slate-500 mt-1">សូមសាកល្បងផ្លាស់ប្តូរខែ ឬតម្រងស្វែងរករបស់អ្នក</p>
            </TableEmpty>
          </TableBody>
        </Table>
      </div>
    </Card>

    <!-- Create / Edit Dialog -->
    <InvoiceDialog v-model:open="isCreateDialogOpen" :invoice="selectedInvoiceForEdit" @save="handleSaveInvoice" />

    <!-- Record Payment Dialog -->
    <InvoicePaymentDialog v-model:open="isPaymentDialogOpen" :invoice="selectedInvoiceForPayment"
      @submit="handlePaymentSubmit" />
  </div>
</template>
