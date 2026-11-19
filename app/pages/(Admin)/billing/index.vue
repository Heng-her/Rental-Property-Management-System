<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Calendar,
  Building2,
  Receipt,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Zap,
  Droplets,
  DollarSign,
  ArrowRight,
  Filter,
  RefreshCw,
  Search,
  Check,
  Eye,
  Layers,
  FileCheck2
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import AppSelect from '~/components/ui/AppSelect.vue'
import AppDatePicker from '~/components/ui/AppDatePicker.vue'
import Input from '~/components/ui/input/Input.vue'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter
} from '~/components/ui/card'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableEmpty
} from '~/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '~/components/ui/dialog'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'ដំណើរការគណនាវិក្កយបត្រប្រចាំខែ (Monthly Billing) - SmartRent'
})

// Filter States
const selectedProperty = ref<string>('all')
const selectedMonth = ref<string>('2026-11')
const defaultDueDate = ref<string>('2026-11-05')
const searchQuery = ref<string>('')
const toastMessage = ref<string | null>(null)
const isConfirmBatchDialogOpen = ref<boolean>(false)

function showToast(msg: string) {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = null
  }, 3500)
}

const propertyOptions = [
  { label: 'អចលនទ្រព្យទាំងអស់ (All Properties)', value: 'all' },
  { label: 'Sunrise Luxury Apartment', value: 'prop-01' },
  { label: 'BKK1 Modern Studio', value: 'prop-02' },
  { label: 'Sensok Green Villa', value: 'prop-03' }
]

const monthOptions = [
  { label: 'ខែ វិច្ឆិកា 2026', value: '2026-11' },
  { label: 'ខែ តុលា 2026', value: '2026-10' },
  { label: 'ខែ កញ្ញា 2026', value: '2026-09' }
]

export interface BillingCandidate {
  id: string
  propertyId: string
  propertyName: string
  roomId: string
  roomNumber: string
  floorNumber: number
  tenantId: string
  tenantName: string
  tenantPhone: string
  rentPrice: number
  electricUsage: number
  electricRate: number
  electricCost: number
  waterUsage: number
  waterRate: number
  waterCost: number
  waterMethod: 'metered' | 'per_person' | 'fixed_room'
  trashFee: number
  wifiFee: number
  discount: number
  isReadingsComplete: boolean
  isAlreadyInvoiced: boolean
  invoiceNumber?: string
  isSelected: boolean
}

// Initial Mock Occupied Rooms for Billing Cycle
const candidates = ref<BillingCandidate[]>([
  {
    id: 'bill-cand-1',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-101',
    roomNumber: 'A-101',
    floorNumber: 1,
    tenantId: 'TNT-001',
    tenantName: 'សុខ ចាន់ដារ៉ា (Sok Chandara)',
    tenantPhone: '012 889 977',
    rentPrice: 280,
    electricUsage: 120,
    electricRate: 0.25,
    electricCost: 30,
    waterUsage: 8,
    waterRate: 0.6,
    waterCost: 4.8,
    waterMethod: 'metered',
    trashFee: 3,
    wifiFee: 5,
    discount: 0,
    isReadingsComplete: true,
    isAlreadyInvoiced: true,
    invoiceNumber: 'INV-202611-001',
    isSelected: false
  },
  {
    id: 'bill-cand-2',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-102',
    roomNumber: 'A-102',
    floorNumber: 1,
    tenantId: 'TNT-002',
    tenantName: 'លី ម៉េងហុង (Ly Menghong)',
    tenantPhone: '098 765 432',
    rentPrice: 320,
    electricUsage: 145,
    electricRate: 0.25,
    electricCost: 36.25,
    waterUsage: 10,
    waterRate: 0.6,
    waterCost: 6,
    waterMethod: 'metered',
    trashFee: 3,
    wifiFee: 0,
    discount: 0,
    isReadingsComplete: true,
    isAlreadyInvoiced: true,
    invoiceNumber: 'INV-202611-002',
    isSelected: false
  },
  {
    id: 'bill-cand-3',
    propertyId: 'prop-02',
    propertyName: 'BKK1 Modern Studio',
    roomId: 'room-201',
    roomNumber: 'B-201',
    floorNumber: 2,
    tenantId: 'TNT-003',
    tenantName: 'ជា សុវណ្ណារ៉ា (Chea Sovannara)',
    tenantPhone: '010 334 556',
    rentPrice: 450,
    electricUsage: 210,
    electricRate: 0.25,
    electricCost: 52.5,
    waterUsage: 2,
    waterRate: 2,
    waterCost: 4,
    waterMethod: 'per_person',
    trashFee: 0,
    wifiFee: 0,
    discount: 10,
    isReadingsComplete: true,
    isAlreadyInvoiced: true,
    invoiceNumber: 'INV-202611-003',
    isSelected: false
  },
  {
    id: 'bill-cand-4',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-202',
    roomNumber: 'A-202',
    floorNumber: 2,
    tenantId: 'TNT-005',
    tenantName: 'កែវ សុខា (Keo Sokha)',
    tenantPhone: '015 667 788',
    rentPrice: 300,
    electricUsage: 98,
    electricRate: 0.25,
    electricCost: 24.5,
    waterUsage: 6,
    waterRate: 0.6,
    waterCost: 3.6,
    waterMethod: 'metered',
    trashFee: 3,
    wifiFee: 5,
    discount: 0,
    isReadingsComplete: true,
    isAlreadyInvoiced: false,
    isSelected: true
  },
  {
    id: 'bill-cand-5',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-301',
    roomNumber: 'A-301',
    floorNumber: 3,
    tenantId: 'TNT-006',
    tenantName: 'ទូច បញ្ញា (Touch Panha)',
    tenantPhone: '089 223 344',
    rentPrice: 350,
    electricUsage: 0,
    electricRate: 0.25,
    electricCost: 0,
    waterUsage: 0,
    waterRate: 0.6,
    waterCost: 0,
    waterMethod: 'metered',
    trashFee: 3,
    wifiFee: 0,
    discount: 0,
    isReadingsComplete: false,
    isAlreadyInvoiced: false,
    isSelected: false
  }
])

// Filtered Candidates
const filteredCandidates = computed(() => {
  return candidates.value.filter((cand) => {
    if (selectedProperty.value !== 'all' && cand.propertyId !== selectedProperty.value) {
      return false
    }
    if (searchQuery.value.trim()) {
      const q = searchQuery.value.toLowerCase().trim()
      const matchRoom = cand.roomNumber.toLowerCase().includes(q)
      const matchTenant = cand.tenantName.toLowerCase().includes(q)
      const matchProperty = cand.propertyName.toLowerCase().includes(q)
      if (!matchRoom && !matchTenant && !matchProperty) return false
    }
    return true
  })
})

function calculateTotal(c: BillingCandidate): number {
  const sum = c.rentPrice + c.electricCost + c.waterCost + c.trashFee + c.wifiFee - c.discount
  return Math.max(0, Number(sum.toFixed(2)))
}

// Selection computations
const selectedCandidates = computed(() => {
  return filteredCandidates.value.filter((c) => c.isSelected && !c.isAlreadyInvoiced)
})

const isAllSelected = computed({
  get: () => {
    const unInvoiced = filteredCandidates.value.filter((c) => !c.isAlreadyInvoiced)
    return unInvoiced.length > 0 && unInvoiced.every((c) => c.isSelected)
  },
  set: (val: boolean) => {
    filteredCandidates.value.forEach((c) => {
      if (!c.isAlreadyInvoiced) {
        c.isSelected = val
      }
    })
  }
})

// Metrics
const totalReadyCount = computed(() => {
  return filteredCandidates.value.filter((c) => c.isReadingsComplete && !c.isAlreadyInvoiced).length
})

const totalPendingReadingsCount = computed(() => {
  return filteredCandidates.value.filter((c) => !c.isReadingsComplete).length
})

const totalInvoicedCount = computed(() => {
  return filteredCandidates.value.filter((c) => c.isAlreadyInvoiced).length
})

const estimatedSelectedTotal = computed(() => {
  return selectedCandidates.value.reduce((sum, c) => sum + calculateTotal(c), 0)
})

// Single invoice generation
function handleGenerateSingle(candidate: BillingCandidate) {
  if (!candidate.isReadingsComplete) {
    const ok = confirm(`បន្ទប់ ${candidate.roomNumber} មិនទាន់បានកត់ត្រាលេខទឹកភ្លើងគ្រប់គ្រាន់នៅឡើយ។ តើអ្នកចង់ចេញវិក្កយបត្រដោយមិនគិតថ្លៃទឹកភ្លើងដែរឬទេ?`)
    if (!ok) return
  }

  const generatedNo = `INV-${selectedMonth.value.replace('-', '')}-${String(Math.floor(Math.random() * 900) + 100)}`
  candidate.isAlreadyInvoiced = true
  candidate.invoiceNumber = generatedNo
  candidate.isSelected = false

  showToast(`បានចេញវិក្កយបត្រ #${generatedNo} សម្រាប់បន្ទប់ ${candidate.roomNumber} ដោយជោគជ័យ!`)
}

// Batch generation
function handleTriggerBatch() {
  if (selectedCandidates.value.length === 0) {
    alert('សូមជ្រើសរើសបន្ទប់យ៉ាងហោចណាស់មួយដើម្បីចេញវិក្កយបត្រ!')
    return
  }
  isConfirmBatchDialogOpen.value = true
}

function handleConfirmBatch() {
  const count = selectedCandidates.value.length
  selectedCandidates.value.forEach((c) => {
    const generatedNo = `INV-${selectedMonth.value.replace('-', '')}-${String(Math.floor(Math.random() * 900) + 100)}`
    c.isAlreadyInvoiced = true
    c.invoiceNumber = generatedNo
    c.isSelected = false
  })

  isConfirmBatchDialogOpen.value = false
  showToast(`បានបង្កើតវិក្កយបត្រចំនួន ${count} សន្លឹកដោយជោគជ័យ!`)
}
</script>

<template>
  <div class="space-y-6">
    <!-- Toast Notification -->
    <div
      v-if="toastMessage"
      class="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl animate-in fade-in slide-in-from-bottom-2"
    >
      <CheckCircle2 class="h-4 w-4 text-emerald-400" />
      <span>{{ toastMessage }}</span>
    </div>

    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
      <div>
        <div class="flex items-center gap-2.5">
          <div class="p-2 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
            <Calendar class="h-5 w-5 sm:h-6 sm:w-6" />
          </div>
          <div>
            <h1 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              ដំណើរការគណនាវិក្កយបត្រប្រចាំខែ (Monthly Billing Cycle)
            </h1>
            <p class="text-[11px] sm:text-xs text-slate-500 mt-0.5">
              ប្រមូលផ្តុំថ្លៃជួលបន្ទប់ ថ្លៃទឹក-ភ្លើងដែលបានកត់ត្រា និងសេវាផ្សេងៗដើម្បីចេញវិក្កយបត្រជាបណ្តុំ
            </p>
          </div>
        </div>
      </div>

      <!-- Action buttons -->
      <div class="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
        <Button
          variant="outline"
          size="sm"
          class="rounded-xl border-slate-300 flex-1 sm:flex-none text-xs"
          @click="navigateTo('/utilities')"
        >
          <Zap class="h-4 w-4 mr-1 sm:mr-1.5 text-amber-500" />
          <span class="hidden sm:inline">ពិនិត្យលេខកុងទ័រទឹកភ្លើង (Utilities)</span>
          <span class="sm:hidden">កុងទ័រទឹកភ្លើង</span>
        </Button>

        <Button
          variant="secondary"
          size="sm"
          class="rounded-xl flex-1 sm:flex-none text-xs"
          @click="navigateTo('/invoices')"
        >
          <Receipt class="h-4 w-4 mr-1 sm:mr-1.5 text-indigo-600" />
          <span class="hidden sm:inline">ទៅកាន់បញ្ជីវិក្កយបត្រ (Invoices)</span>
          <span class="sm:hidden">បញ្ជីវិក្កយបត្រ</span>
        </Button>
      </div>
    </div>

    <!-- KPI Summary Row (Compact 2x2 grid on mobile, 4 cols on desktop) -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <Card class="border-slate-200/80 shadow-2xs">
        <CardContent class="p-3 sm:p-4 flex items-center justify-between">
          <div class="space-y-0.5 sm:space-y-1">
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium truncate">បន្ទប់សកម្មសរុប</p>
            <p class="text-base sm:text-xl font-bold font-mono text-slate-900">{{ candidates.length }} បន្ទប់</p>
            <p class="text-[10px] sm:text-[11px] text-slate-400 truncate">វដ្តខែ {{ selectedMonth }}</p>
          </div>
          <div class="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
            <Layers class="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </CardContent>
      </Card>

      <Card class="border-slate-200/80 shadow-2xs">
        <CardContent class="p-3 sm:p-4 flex items-center justify-between">
          <div class="space-y-0.5 sm:space-y-1">
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium truncate">ត្រៀមចេញ (Ready)</p>
            <p class="text-base sm:text-xl font-bold font-mono text-indigo-600">{{ totalReadyCount }} បន្ទប់</p>
            <p class="text-[10px] sm:text-[11px] text-indigo-500 truncate">កត់ត្រាទឹកភ្លើងរួច</p>
          </div>
          <div class="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
            <FileCheck2 class="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </CardContent>
      </Card>

      <Card class="border-slate-200/80 shadow-2xs">
        <CardContent class="p-3 sm:p-4 flex items-center justify-between">
          <div class="space-y-0.5 sm:space-y-1">
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium truncate">ខ្វះកុងទ័រ (Pending)</p>
            <p class="text-base sm:text-xl font-bold font-mono text-amber-600">{{ totalPendingReadingsCount }} បន្ទប់</p>
            <p class="text-[10px] sm:text-[11px] text-amber-600 truncate">ត្រូវកត់បន្ថែម</p>
          </div>
          <div class="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <AlertTriangle class="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </CardContent>
      </Card>

      <Card class="border-slate-200/80 shadow-2xs">
        <CardContent class="p-3 sm:p-4 flex items-center justify-between">
          <div class="space-y-0.5 sm:space-y-1">
            <p class="text-[11px] sm:text-xs text-slate-500 font-medium truncate">ចេញវិក្កយបត្ររួច</p>
            <p class="text-base sm:text-xl font-bold font-mono text-emerald-600">{{ totalInvoicedCount }} បន្ទប់</p>
            <p class="text-[10px] sm:text-[11px] text-emerald-600 truncate">មានលេខវិក្កយបត្រ</p>
          </div>
          <div class="h-8 w-8 sm:h-10 sm:w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <CheckCircle2 class="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Filter & Control Toolbar -->
    <Card class="border-slate-200/80 shadow-2xs">
      <CardContent class="p-4">
        <div class="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div class="relative flex-1">
            <Search class="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              v-model="searchQuery"
              placeholder="ស្វែងរកតាមលេខបន្ទប់, ឈ្មោះអ្នកជួល, ឬអចលនទ្រព្យ..."
              class="pl-9 h-10 text-xs bg-slate-50/60"
            />
          </div>

          <div class="w-full md:w-64">
            <AppSelect
              v-model="selectedProperty"
              :options="propertyOptions"
              placeholder="ជ្រើសរើសអចលនទ្រព្យ"
            />
          </div>

          <div class="w-full md:w-52">
            <AppSelect
              v-model="selectedMonth"
              :options="monthOptions"
              placeholder="ជ្រើសរើសវដ្តខែ..."
            />
          </div>

          <!-- Batch Run Button -->
          <Button
            variant="primary"
            size="sm"
            class="h-10 px-4 rounded-xl shadow-xs shrink-0"
            :disabled="selectedCandidates.length === 0"
            @click="handleTriggerBatch"
          >
            <Receipt class="h-4 w-4 mr-1.5" />
            ចេញវិក្កយបត្រដែលបានជ្រើសរើស ({{ selectedCandidates.length }})
          </Button>
        </div>
      </CardContent>
    </Card>

    <!-- Pre-Billing Candidates Table -->
    <Card class="border-slate-200/80 shadow-2xs overflow-hidden">
      <div class="p-3 sm:p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-slate-50/50">
        <div class="flex flex-wrap items-center gap-2 sm:gap-3">
          <div class="flex items-center gap-2">
            <input
              v-model="isAllSelected"
              type="checkbox"
              class="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
            />
            <span class="text-xs font-semibold text-slate-700">ជ្រើសរើសទាំងអស់ (Select All)</span>
          </div>
          <span class="text-xs text-slate-400 hidden sm:inline">|</span>
          <span class="text-xs text-slate-500">
            បានជ្រើសរើស <strong class="text-indigo-700 font-mono">{{ selectedCandidates.length }}</strong> បន្ទប់
            (សរុបប្រហែល៖ <strong class="text-slate-900 font-mono">${{ estimatedSelectedTotal.toFixed(2) }}</strong>)
          </span>
        </div>

        <div class="flex items-center gap-2 text-[11px] sm:text-xs text-slate-600">
          <span class="shrink-0">ថ្ងៃផុតកំណត់បង់ប្រាក់៖</span>
          <div class="w-36">
            <AppDatePicker
              v-model="defaultDueDate"
              placeholder="ថ្ងៃផុតកំណត់"
              class="h-8 text-xs"
            />
          </div>
        </div>
      </div>

      <div class="overflow-x-auto">
        <Table class="min-w-[760px]">
          <TableHeader>
            <TableRow class="bg-slate-50/75 border-b border-slate-200">
              <TableHead class="w-12 text-center"></TableHead>
              <TableHead class="text-xs font-semibold text-slate-700">បន្ទប់ & ជាន់</TableHead>
              <TableHead class="text-xs font-semibold text-slate-700">អ្នកជួល (Tenant)</TableHead>
              <TableHead class="text-right text-xs font-semibold text-slate-700">ថ្លៃជួលបន្ទប់</TableHead>
              <TableHead class="text-right text-xs font-semibold text-slate-700">ថ្លៃភ្លើង (Elec)</TableHead>
              <TableHead class="text-right text-xs font-semibold text-slate-700">ថ្លៃទឹក (Water)</TableHead>
              <TableHead class="text-right text-xs font-semibold text-slate-700">សេវាផ្សេងៗ</TableHead>
              <TableHead class="text-right text-xs font-semibold text-slate-700">សរុបគណនា</TableHead>
              <TableHead class="text-center text-xs font-semibold text-slate-700">ស្ថានភាពកុងទ័រ</TableHead>
              <TableHead class="text-center text-xs font-semibold text-slate-700">ស្ថានភាពចេញ</TableHead>
              <TableHead class="text-right text-xs font-semibold text-slate-700 w-28">សកម្មភាព</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow
              v-for="cand in filteredCandidates"
              :key="cand.id"
              class="hover:bg-slate-50/60 transition-colors"
            >
              <!-- Checkbox -->
              <TableCell class="text-center">
                <input
                  v-model="cand.isSelected"
                  type="checkbox"
                  :disabled="cand.isAlreadyInvoiced"
                  class="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer disabled:opacity-30"
                />
              </TableCell>

              <!-- Room -->
              <TableCell>
                <div class="font-bold font-mono text-slate-900 text-xs">បន្ទប់ {{ cand.roomNumber }}</div>
                <div class="text-[11px] text-slate-500">{{ cand.propertyName }} (ជាន់ {{ cand.floorNumber }})</div>
              </TableCell>

              <!-- Tenant -->
              <TableCell>
                <div class="font-semibold text-slate-800 text-xs">{{ cand.tenantName }}</div>
                <div class="text-[11px] text-slate-500 font-mono">{{ cand.tenantPhone }}</div>
              </TableCell>

              <!-- Rent -->
              <TableCell class="text-right font-mono text-xs font-bold text-slate-800">
                ${{ cand.rentPrice.toFixed(2) }}
              </TableCell>

              <!-- Electric -->
              <TableCell class="text-right font-mono text-xs">
                <div class="font-bold text-amber-700">${{ cand.electricCost.toFixed(2) }}</div>
                <div class="text-[10px] text-slate-400 font-mono">{{ cand.electricUsage }} kWh</div>
              </TableCell>

              <!-- Water -->
              <TableCell class="text-right font-mono text-xs">
                <div class="font-bold text-cyan-700">${{ cand.waterCost.toFixed(2) }}</div>
                <div class="text-[10px] text-slate-400 font-mono">{{ cand.waterUsage }} {{ cand.waterMethod === 'per_person' ? 'នាក់' : 'm³' }}</div>
              </TableCell>

              <!-- Extra Fees -->
              <TableCell class="text-right font-mono text-xs text-slate-600">
                ${{ (cand.trashFee + cand.wifiFee).toFixed(2) }}
              </TableCell>

              <!-- Total Calculated -->
              <TableCell class="text-right font-mono text-xs font-extrabold text-indigo-700">
                ${{ calculateTotal(cand).toFixed(2) }}
              </TableCell>

              <!-- Readings Status -->
              <TableCell class="text-center">
                <Badge
                  :variant="cand.isReadingsComplete ? 'success' : 'warning'"
                  class="text-[10px] px-2 py-0.5"
                >
                  {{ cand.isReadingsComplete ? 'រួចរាល់' : 'ខ្វះលេខកុងទ័រ' }}
                </Badge>
              </TableCell>

              <!-- Invoice Status -->
              <TableCell class="text-center">
                <div v-if="cand.isAlreadyInvoiced" class="space-y-0.5">
                  <Badge variant="outlineSuccess" class="text-[10px] px-2 py-0.5">
                    បានចេញវិក្កយបត្រ
                  </Badge>
                  <p class="text-[10px] font-mono text-indigo-600 font-bold">#{{ cand.invoiceNumber }}</p>
                </div>
                <Badge v-else variant="outline" class="text-[10px] px-2 py-0.5 text-slate-500">
                  មិនទាន់ចេញ
                </Badge>
              </TableCell>

              <!-- Action -->
              <TableCell class="text-right">
                <div class="flex items-center justify-end gap-1.5">
                  <Button
                    v-if="!cand.isAlreadyInvoiced"
                    variant="outline"
                    size="xs"
                    class="h-7 text-xs rounded-lg border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                    title="ចេញវិក្កយបត្របន្ទប់នេះ"
                    @click="handleGenerateSingle(cand)"
                  >
                    <Receipt class="h-3.5 w-3.5 mr-1" />
                    ចេញវិក្កយបត្រ
                  </Button>

                  <Button
                    v-else
                    variant="ghost"
                    size="xs"
                    class="h-7 text-xs rounded-lg text-slate-600 hover:text-indigo-600"
                    title="ពិនិត្យមើលវិក្កយបត្រ"
                    @click="navigateTo(`/invoices/${cand.invoiceNumber}`)"
                  >
                    <Eye class="h-3.5 w-3.5 mr-1" />
                    មើល
                  </Button>
                </div>
              </TableCell>
            </TableRow>

            <TableEmpty
              v-if="filteredCandidates.length === 0"
              :colspan="11"
              class="py-12 text-center"
            >
              <div class="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-2">
                <Receipt class="h-6 w-6" />
              </div>
              <p class="text-sm font-semibold text-slate-900">មិនមានបន្ទប់សកម្មសម្រាប់គណនាវិក្កយបត្រឡើយ</p>
            </TableEmpty>
          </TableBody>
        </Table>
      </div>
    </Card>

    <!-- Confirm Batch Generation Dialog -->
    <Dialog v-model:open="isConfirmBatchDialogOpen">
      <DialogContent class="sm:max-w-md rounded-2xl p-6 border border-slate-200 bg-white shadow-xl gap-0">
        <DialogHeader class="pb-3 border-b border-slate-100 text-left">
          <div class="flex items-center gap-2">
            <div class="p-2 rounded-xl bg-indigo-50 text-indigo-700">
              <Receipt class="h-5 w-5" />
            </div>
            <div>
              <DialogTitle class="text-base font-bold text-slate-900">
                បញ្ជាក់ការចេញវិក្កយបត្រជាបណ្តុំ (Batch Invoice Generation)
              </DialogTitle>
              <DialogDescription class="text-xs text-slate-500">
                សម្រាប់វដ្តខែ {{ selectedMonth }}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div class="space-y-3 pt-4 text-xs">
          <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
            <div class="flex justify-between text-slate-600">
              <span>ចំនួនបន្ទប់ដែលបានជ្រើសរើស៖</span>
              <strong class="font-mono text-slate-900">{{ selectedCandidates.length }} បន្ទប់</strong>
            </div>
            <div class="flex justify-between text-slate-600">
              <span>ទឹកប្រាក់សរុបដែលនឹងត្រូវចេញ៖</span>
              <strong class="font-mono text-indigo-700 text-sm font-extrabold">${{ estimatedSelectedTotal.toFixed(2) }}</strong>
            </div>
            <div class="flex justify-between items-center text-slate-600">
              <span>ថ្ងៃផុតកំណត់បង់ប្រាក់៖</span>
              <div class="w-36">
                <AppDatePicker
                  v-model="defaultDueDate"
                  placeholder="ថ្ងៃផុតកំណត់"
                  class="h-8 text-xs bg-white"
                />
              </div>
            </div>
          </div>

          <p class="text-slate-500 text-[11px]">
            * ប្រព័ន្ធនឹងបង្កើតវិក្កយបត្រដោយស្វ័យប្រវត្តិតាមការគណនាថ្លៃជួលបន្ទប់ និងថ្លៃទឹកភ្លើង។
            អ្នកអាចកែសម្រួល ឬបោះពុម្ពបានគ្រប់ពេលវេលានៅក្នុងទំព័រវិក្កយបត្រ។
          </p>
        </div>

        <DialogFooter class="pt-4 border-t border-slate-100 mt-5 flex items-center justify-end gap-2.5">
          <Button
            variant="outline"
            size="md"
            class="rounded-xl"
            @click="isConfirmBatchDialogOpen = false"
          >
            បោះបង់
          </Button>
          <Button
            variant="primary"
            size="md"
            class="rounded-xl"
            @click="handleConfirmBatch"
          >
            <CheckCircle2 class="h-4 w-4 mr-1.5" />
            បញ្ជាក់ការបង្កើតវិក្កយបត្រ
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
