<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  Zap,
  Droplets,
  Gauge,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  FileSpreadsheet,
  Receipt,
  Layers,
  ArrowRight,
  TrendingUp,
  RefreshCw,
  Building2,
  Check,
  Edit,
  Trash2,
  MoreVertical,
  Settings,
  User,
  Users
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import AppSelect from '~/components/ui/AppSelect.vue'
import AppTabs, { type TabItem } from '~/components/ui/AppTabs.vue'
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
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator
} from '~/components/ui/dropdown-menu'

// Sub-components
import RateConfigDialog, { type UtilityRateItem } from '~/components/utilities/RateConfigDialog.vue'

export interface MeterReadingRecord {
  id: string
  propertyId: string
  propertyName: string
  roomId: string
  roomNumber: string
  tenantName: string
  contractStatus: 'Active' | 'Terminated' | 'Expired'
  occupantsCount?: number
  utilityType: 'electricity' | 'water'
  billingMethod?: 'metered' | 'per_person' | 'fixed_room'
  meterCode: string
  billingPeriod: string
  prevReading: number
  currentReading: number | null
  ratePerUnit: number
  unitName: string
  currency?: 'USD' | 'KHR'
  readingDate?: string
  recordedBy?: string
  photoUrl?: string
  notes?: string
  status: 'Pending' | 'Recorded' | 'Anomaly'
}

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'ការគ្រប់គ្រងទឹក-ភ្លើង & កុងទ័រ (Utilities) - SmartRent'
})

// Active Tab State
type UtilityTab = 'readings' | 'rates'
const activeTab = ref<UtilityTab>('readings')

// Tabs Configuration
const tabItems = computed<TabItem[]>(() => [
  {
    value: 'readings',
    label: 'កត់ត្រាលេខប្រចាំខែ (Monthly Readings)',
    badge: pendingReadingsCount.value > 0 ? pendingReadingsCount.value : undefined
  },
  {
    value: 'rates',
    label: 'អត្រាតម្លៃទឹក-ភ្លើង (Rates & Pricing)'
  }
])

// Toast Notification Feedback
const toastMessage = ref<string | null>(null)
function showToast(message: string) {
  toastMessage.value = message
  setTimeout(() => {
    toastMessage.value = null
  }, 3500)
}

// Filter States
const selectedProperty = ref<string>('all')
const selectedMonth = ref<string>('2026-11')
const selectedUtilityType = ref<string>('all')
const selectedStatus = ref<string>('all')
const searchQuery = ref<string>('')

const propertyOptions = [
  { label: 'អចលនទ្រព្យទាំងអស់ (All Properties)', value: 'all' },
  { label: 'Sunrise Luxury Apartment', value: 'prop-01' },
  { label: 'TK Star Condominium', value: 'prop-02' },
  { label: 'BKK1 Residence', value: 'prop-03' },
  { label: 'Sensok Green Villa', value: 'prop-04' }
]

const monthOptions = [
  { label: 'ខែ វិច្ឆិកា 2026 (November 2026)', value: '2026-11' },
  { label: 'ខែ តុលា 2026 (October 2026)', value: '2026-10' },
  { label: 'ខែ កញ្ញា 2026 (September 2026)', value: '2026-09' }
]

const utilityTypeOptions = [
  { label: 'សេវាទាំងអស់ (All Utilities)', value: 'all' },
  { label: '⚡ អគ្គិសនី (Electricity)', value: 'electricity' },
  { label: '💧 ទឹកស្អាត (Water)', value: 'water' }
]

const statusFilterOptions = [
  { label: 'ស្ថានភាពទាំងអស់ (All Status)', value: 'all' },
  { label: 'បានកត់ត្រា (Recorded)', value: 'Recorded' },
  { label: 'មិនទាន់កត់ (Pending)', value: 'Pending' },
  { label: 'មិនប្រក្រតី (Anomaly)', value: 'Anomaly' }
]

// ==========================================
// 1. MONTHLY READINGS DATA & LOGIC
// ==========================================
const readings = ref<MeterReadingRecord[]>([
  {
    id: 'rd-01',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-101',
    roomNumber: 'A-101',
    tenantName: 'សុខ ចាន់ដារ៉ា (Sok Chandara)',
    contractStatus: 'Active',
    utilityType: 'electricity',
    meterCode: 'EM-A101',
    billingPeriod: '2026-11',
    prevReading: 1240,
    currentReading: 1395,
    ratePerUnit: 0.25,
    unitName: 'kWh',
    readingDate: '2026-11-01',
    recordedBy: 'Admin Staff',
    notes: 'ដំណើរការប្រក្រតី',
    status: 'Recorded'
  },
  {
    id: 'rd-02',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-101',
    roomNumber: 'A-101',
    tenantName: 'សុខ ចាន់ដារ៉ា (Sok Chandara)',
    contractStatus: 'Active',
    utilityType: 'water',
    meterCode: 'WM-A101',
    billingPeriod: '2026-11',
    prevReading: 310,
    currentReading: 325,
    ratePerUnit: 0.60,
    unitName: 'm³',
    readingDate: '2026-11-01',
    recordedBy: 'Admin Staff',
    notes: '',
    status: 'Recorded'
  },
  {
    id: 'rd-03',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-102',
    roomNumber: 'A-102',
    tenantName: 'គង់ ពិសិដ្ឋ (Kong Piseth)',
    contractStatus: 'Active',
    utilityType: 'electricity',
    meterCode: 'EM-A102',
    billingPeriod: '2026-11',
    prevReading: 890,
    currentReading: 1040,
    ratePerUnit: 0.25,
    unitName: 'kWh',
    readingDate: '2026-11-01',
    recordedBy: 'Admin Staff',
    status: 'Recorded'
  },
  {
    id: 'rd-04',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-102',
    roomNumber: 'A-102',
    tenantName: 'គង់ ពិសិដ្ឋ (Kong Piseth)',
    contractStatus: 'Active',
    utilityType: 'water',
    meterCode: 'WM-A102',
    billingPeriod: '2026-11',
    prevReading: 245,
    currentReading: 258,
    ratePerUnit: 0.60,
    unitName: 'm³',
    readingDate: '2026-11-01',
    recordedBy: 'Admin Staff',
    status: 'Recorded'
  },
  {
    id: 'rd-05',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-201',
    roomNumber: 'A-201',
    tenantName: 'ម៉េង ស្រីពៅ (Meng Sreypov)',
    contractStatus: 'Active',
    utilityType: 'electricity',
    meterCode: 'EM-A201',
    billingPeriod: '2026-11',
    prevReading: 1530,
    currentReading: 2180, // High spike
    ratePerUnit: 0.25,
    unitName: 'kWh',
    readingDate: '2026-11-02',
    recordedBy: 'Staff Piseth',
    notes: 'កម្រិតប្រើប្រាស់ឡើងខ្ពស់ខុសធម្មតា (+650 kWh)',
    status: 'Anomaly'
  },
  {
    id: 'rd-06',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-201',
    roomNumber: 'A-201',
    tenantName: 'ម៉េង ស្រីពៅ (Meng Sreypov)',
    contractStatus: 'Active',
    utilityType: 'water',
    meterCode: 'WM-A201',
    billingPeriod: '2026-11',
    prevReading: 420,
    currentReading: 435,
    ratePerUnit: 0.60,
    unitName: 'm³',
    readingDate: '2026-11-02',
    recordedBy: 'Staff Piseth',
    status: 'Recorded'
  },
  {
    id: 'rd-07',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-301',
    roomNumber: 'A-301',
    tenantName: 'អ៊ុំ សារ៉ាត (Oum Sarath)',
    contractStatus: 'Active',
    occupantsCount: 2,
    utilityType: 'electricity',
    billingMethod: 'metered',
    meterCode: 'EM-A301',
    billingPeriod: '2026-11',
    prevReading: 720,
    currentReading: null, // Pending
    ratePerUnit: 0.25,
    unitName: 'kWh',
    status: 'Pending'
  },
  {
    id: 'rd-08',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-301',
    roomNumber: 'A-301',
    tenantName: 'អ៊ុំ សារ៉ាត (Oum Sarath)',
    contractStatus: 'Active',
    occupantsCount: 2,
    utilityType: 'water',
    billingMethod: 'per_person',
    meterCode: 'WATER-HEADCOUNT',
    billingPeriod: '2026-11',
    prevReading: 0,
    currentReading: 2,
    ratePerUnit: 10000,
    unitName: 'នាក់',
    currency: 'KHR',
    notes: 'គិតថ្លៃទឹកតាមចំនួនមនុស្ស (២ នាក់ = ២០,០០០ ៛)',
    status: 'Recorded'
  },
  // Example of a moved-out tenant / terminated contract (Hidden from active monthly billing)
  {
    id: 'rd-09',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    roomId: 'room-401',
    roomNumber: 'A-401',
    tenantName: 'អតីតអ្នកជួល (Past Tenant)',
    contractStatus: 'Terminated',
    utilityType: 'electricity',
    meterCode: 'EM-A401',
    billingPeriod: '2026-11',
    prevReading: 500,
    currentReading: 500,
    ratePerUnit: 0.25,
    unitName: 'kWh',
    status: 'Recorded'
  }
])

// Filtered Readings
const filteredReadings = computed(() => {
  return readings.value.filter((r) => {
    // Business Rule: Only show rooms with currently ACTIVE contracts (hide vacant or moved-out rooms)
    if (r.contractStatus !== 'Active') return false

    const matchProp = selectedProperty.value === 'all' || r.propertyId === selectedProperty.value
    const matchType = selectedUtilityType.value === 'all' || r.utilityType === selectedUtilityType.value
    const matchStatus = selectedStatus.value === 'all' || r.status === selectedStatus.value
    const query = searchQuery.value.toLowerCase().trim()
    const matchQuery =
      !query ||
      r.roomNumber.toLowerCase().includes(query) ||
      r.tenantName.toLowerCase().includes(query) ||
      r.meterCode.toLowerCase().includes(query)

    return matchProp && matchType && matchStatus && matchQuery
  })
})

// KPI Statistics
const totalMetersCount = computed(() => readings.value.length)
const recordedReadingsCount = computed(() => readings.value.filter((r) => r.status === 'Recorded').length)
const pendingReadingsCount = computed(() => readings.value.filter((r) => r.status === 'Pending').length)
const anomalyReadingsCount = computed(() => readings.value.filter((r) => r.status === 'Anomaly').length)
const completionRate = computed(() => {
  if (totalMetersCount.value === 0) return 0
  return Math.round((recordedReadingsCount.value / totalMetersCount.value) * 100)
})

const totalElectricityKwh = computed(() => {
  return readings.value
    .filter((r) => r.utilityType === 'electricity' && r.currentReading !== null && r.currentReading >= r.prevReading)
    .reduce((sum, r) => sum + ((r.currentReading ?? 0) - r.prevReading), 0)
})

const totalElectricityCost = computed(() => {
  return readings.value
    .filter((r) => r.utilityType === 'electricity' && r.currentReading !== null && r.currentReading >= r.prevReading)
    .reduce((sum, r) => sum + ((r.currentReading ?? 0) - r.prevReading) * r.ratePerUnit, 0)
})

const totalWaterM3 = computed(() => {
  return readings.value
    .filter((r) => r.utilityType === 'water' && r.billingMethod !== 'per_person' && r.currentReading !== null && r.currentReading >= r.prevReading)
    .reduce((sum, r) => sum + ((r.currentReading ?? 0) - r.prevReading), 0)
})

const totalWaterCost = computed(() => {
  return readings.value
    .filter((r) => r.utilityType === 'water' && r.contractStatus === 'Active')
    .reduce((sum, r) => sum + calculateCost(r), 0)
})

// Local inputs dictionary for smooth editing & comparison
const tempInputs = ref<Record<string, number | null>>({})

// Initialize & keep tempInputs in sync with readings
watch(
  () => readings.value,
  (list) => {
    for (const r of list) {
      if (!(r.id in tempInputs.value)) {
        tempInputs.value[r.id] = r.currentReading
      }
    }
  },
  { immediate: true, deep: true }
)

function isRowModified(row: MeterReadingRecord): boolean {
  if (row.billingMethod === 'per_person') return false
  const tempVal = tempInputs.value[row.id]
  if (tempVal === undefined) return false
  return tempVal !== row.currentReading
}

// Inline Calculation Helpers
function calculateConsumption(row: MeterReadingRecord): number {
  if (row.billingMethod === 'per_person') {
    return row.occupantsCount || 1
  }
  const val = tempInputs.value[row.id] ?? row.currentReading
  if (val === null || val === undefined) return 0
  return Math.max(0, val - row.prevReading)
}

function calculateCost(row: MeterReadingRecord): number {
  if (row.billingMethod === 'per_person') {
    const people = row.occupantsCount || 1
    if (row.currency === 'KHR') {
      return Number(((people * row.ratePerUnit) / 4000).toFixed(2))
    }
    return Number((people * row.ratePerUnit).toFixed(2))
  }
  return Number((calculateConsumption(row) * row.ratePerUnit).toFixed(2))
}

function isRowNegative(row: MeterReadingRecord): boolean {
  if (row.billingMethod === 'per_person') return false
  const val = tempInputs.value[row.id] ?? row.currentReading
  if (val === null || val === undefined) return false
  return val < row.prevReading
}

function handleInlineReadingChange(row: MeterReadingRecord) {
  if (row.billingMethod === 'per_person') {
    row.status = 'Recorded'
    return
  }
  if (row.currentReading === null || row.currentReading === undefined) {
    row.status = 'Pending'
    return
  }
  if (row.currentReading < row.prevReading) {
    row.status = 'Anomaly'
    return
  }

  // Check spike
  const diff = row.currentReading - row.prevReading
  const isSpike = row.utilityType === 'electricity' ? diff > 400 : diff > 35
  row.status = isSpike ? 'Anomaly' : 'Recorded'
}

function saveReading(row: MeterReadingRecord) {
  const val = tempInputs.value[row.id]
  if (val === null || val === undefined || isNaN(val)) {
    alert('សូមបញ្ចូលលេខកុងទ័រត្រឹមត្រូវសិន!')
    return
  }
  if (isRowNegative(row)) {
    alert(`លេខថ្មីមិនអាចតូចជាងលេខកុងទ័រចាស់ (${row.prevReading}) បានឡើយ!`)
    return
  }

  // Save directly without modal and show Toast notification
  row.currentReading = val
  tempInputs.value[row.id] = val
  handleInlineReadingChange(row)
  row.readingDate = new Date().toISOString().split('T')[0]

  const utilityLabel = row.utilityType === 'electricity' ? 'អគ្គិសនី' : 'ទឹកស្អាត'
  showToast(
    `បានរក្សាទុកលេខកុងទ័រ ${utilityLabel} បន្ទប់ ${row.roomNumber} (${val} ${row.unitName}) ដោយជោគជ័យ!`
  )
}

export interface RoomUtilityGroup {
  roomNumber: string
  propertyName: string
  propertyId: string
  tenantName: string
  readings: MeterReadingRecord[]
  isAllRecorded: boolean
  hasAnomaly: boolean
  hasPending: boolean
  totalRoomCost: number
}

const groupedRooms = computed<RoomUtilityGroup[]>(() => {
  const map = new Map<string, RoomUtilityGroup>()

  for (const r of filteredReadings.value) {
    if (!map.has(r.roomNumber)) {
      map.set(r.roomNumber, {
        roomNumber: r.roomNumber,
        propertyName: r.propertyName,
        propertyId: r.propertyId,
        tenantName: r.tenantName,
        readings: [],
        isAllRecorded: true,
        hasAnomaly: false,
        hasPending: false,
        totalRoomCost: 0
      })
    }
    const group = map.get(r.roomNumber)!
    group.readings.push(r)
  }

  for (const group of map.values()) {
    group.isAllRecorded = group.readings.length > 0 && group.readings.every((r) => r.status === 'Recorded')
    group.hasAnomaly = group.readings.some((r) => r.status === 'Anomaly' || isRowNegative(r))
    group.hasPending = group.readings.some((r) => r.status === 'Pending')
    group.totalRoomCost = group.readings.reduce((sum, r) => sum + calculateCost(r), 0)
  }

  return Array.from(map.values())
})

// Push to Monthly Billing Workflow
function handlePushToBilling() {
  if (pendingReadingsCount.value > 0) {
    const confirmPush = confirm(
      `នៅសល់ ${pendingReadingsCount.value} កុងទ័រមិនទាន់បានកត់លេខ។ តើលោកអ្នកចង់បង្កើតវិក្កយបត្រសម្រាប់កុងទ័រដែលបានកត់រួចរាល់ដែរឬទេ?`
    )
    if (!confirmPush) return
  }

  showToast('បានបញ្ជូនទិន្នន័យទឹក-ភ្លើងទៅកាន់ប្រព័ន្ធ Monthly Billing រួចរាល់!')
}

// ==========================================
// 2. UTILITY RATES & PRICING
// ==========================================
const rateCards = ref<UtilityRateItem[]>([
  {
    id: 'rate-01',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    utilityType: 'electricity',
    billingMethod: 'metered',
    ratePerUnit: 0.25,
    unitName: 'kWh',
    currency: 'USD',
    effectiveDate: '2026-01-01',
    note: 'អត្រាថេរ EDC គិតជាដុល្លារ'
  },
  {
    id: 'rate-02',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    utilityType: 'water',
    billingMethod: 'metered',
    ratePerUnit: 0.60,
    unitName: 'm³',
    currency: 'USD',
    effectiveDate: '2026-01-01',
    note: 'ទឹកស្អាតរដ្ឋាករទឹក (គិតតាមកុងទ័រជាក់ស្តែង)'
  },
  {
    id: 'rate-05',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    utilityType: 'water',
    billingMethod: 'per_person',
    ratePerUnit: 10000,
    unitName: 'នាក់',
    currency: 'KHR',
    effectiveDate: '2026-01-01',
    note: 'គិតតាមចំនួនមនុស្ស (១ នាក់ = ១០,០០០ ៛/ខែ)'
  },
  {
    id: 'rate-03',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    utilityType: 'garbage',
    billingMethod: 'fixed_room',
    ratePerUnit: 5.00,
    unitName: 'ខែ',
    currency: 'USD',
    effectiveDate: '2026-01-01',
    note: 'ថ្លៃសំរាមប្រចាំខែ'
  },
  {
    id: 'rate-04',
    propertyId: 'prop-02',
    propertyName: 'TK Star Condominium',
    utilityType: 'electricity',
    billingMethod: 'metered',
    ratePerUnit: 0.28,
    unitName: 'kWh',
    currency: 'USD',
    effectiveDate: '2026-02-01',
    note: 'ថ្លៃភ្លើងខុនដូ'
  }
])

const isRateDialogOpen = ref(false)
const activeRate = ref<UtilityRateItem | null>(null)

function openRateDialog(rate?: UtilityRateItem) {
  activeRate.value = rate || null
  isRateDialogOpen.value = true
}

function saveRate(rate: UtilityRateItem) {
  if (rate.id) {
    const idx = rateCards.value.findIndex((r) => r.id === rate.id)
    if (idx !== -1) rateCards.value[idx] = rate
  } else {
    rate.id = `rate-${Date.now()}`
    rateCards.value.push(rate)
  }
  showToast(`បានកែសម្រួលអត្រាតម្លៃ ${rate.propertyName} (${rate.utilityType}) ដោយជោគជ័យ!`)
}
</script>

<template>
  <div class="space-y-6 pb-20">
    <!-- Feedback Toast Banner -->
    <transition enter-active-class="transform ease-out duration-300 transition"
      enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
      enter-to-class="translate-y-0 opacity-100 sm:translate-x-0" leave-active-class="transition ease-in duration-100"
      leave-from-class="opacity-100" leave-to-class="opacity-0">
      <div v-if="toastMessage"
        class="fixed top-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 text-white shadow-xl border border-slate-800 text-xs font-medium">
        <CheckCircle2 class="h-4 w-4 text-emerald-400 shrink-0" />
        <span>{{ toastMessage }}</span>
      </div>
    </transition>

    <!-- Page Header & Action Buttons -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div class="flex items-center gap-2">
          <span class="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">SmartRent
            Operations</span>
          <span class="text-xs text-slate-400">•</span>
          <span class="text-xs text-slate-500 font-mono">ខែ វិច្ឆិកា 2026</span>
        </div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900 mt-1">
          ការគ្រប់គ្រងទឹក-ភ្លើង & កុងទ័រ (Utilities & Meters)
        </h1>
        <p class="text-xs text-slate-500 mt-1">
          ស្រង់លេខកុងទ័រប្រចាំខែ គណនាការប្រើប្រាស់ជាក់ស្តែង និងត្រៀមចេញវិក្កយបត្រ
        </p>
      </div>

      <!-- Action Buttons for Monthly Readings -->
      <div v-if="activeTab === 'readings'" class="flex items-center gap-2.5">
        <Button variant="primary" size="sm" @click="handlePushToBilling">
          <Receipt class="h-4 w-4 mr-1.5" />
          បញ្ជូនទៅចេញវិក្កយបត្រ
        </Button>
      </div>

      <!-- Action Buttons for Rates & Pricing -->
      <div v-else-if="activeTab === 'rates'" class="flex items-center gap-2.5">
        <Button variant="primary" size="sm" @click="openRateDialog()">
          <Plus class="h-4 w-4 mr-1.5" />
          បន្ថែមអត្រាតម្លៃថ្មី
        </Button>
      </div>
    </div>

    <!-- Summary KPI Cards (2 cols on mobile, 4 cols on desktop) -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <!-- KPI 1: Reading Progress -->
      <Card class="border-slate-200/80 shadow-2xs bg-white hover:bg-emerald-50/30 hover:border-emerald-300 transition-all duration-200 hover:shadow-xs cursor-default">
        <CardContent class="p-3.5 sm:p-5">
          <div class="flex items-center justify-between gap-1">
            <span class="text-[11px] sm:text-xs font-medium text-slate-500 truncate">វឌ្ឍនភាពកត់ត្រាខែនេះ</span>
            <div class="h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <CheckCircle2 class="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </div>
          <div class="mt-2 flex flex-wrap items-baseline gap-1.5 sm:gap-2">
            <div class="text-xl sm:text-2xl font-bold text-slate-900">{{ recordedReadingsCount }}/{{ totalMetersCount }}</div>
            <span class="text-[10px] sm:text-xs font-semibold text-emerald-600 truncate">{{ completionRate }}% រួចរាល់</span>
          </div>
          <!-- Progress Bar -->
          <div class="w-full bg-slate-100 rounded-full h-1.5 mt-2.5 sm:mt-3 overflow-hidden">
            <div class="bg-emerald-600 h-1.5 rounded-full transition-all duration-500"
              :style="{ width: `${completionRate}%` }"></div>
          </div>
        </CardContent>
      </Card>

      <!-- KPI 2: Electricity Usage -->
      <Card class="border-slate-200/80 shadow-2xs bg-white hover:bg-amber-50/30 hover:border-amber-300 transition-all duration-200 hover:shadow-xs cursor-default">
        <CardContent class="p-3.5 sm:p-5">
          <div class="flex items-center justify-between gap-1">
            <span class="text-[11px] sm:text-xs font-medium text-slate-500 truncate">អគ្គិសនីប្រើសរុប (Electricity)</span>
            <div class="h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
              <Zap class="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </div>
          <div class="mt-2 flex flex-wrap items-baseline gap-1 sm:gap-2">
            <div class="text-xl sm:text-2xl font-bold font-mono text-slate-900">{{ totalElectricityKwh.toLocaleString() }}</div>
            <span class="text-[11px] sm:text-xs text-slate-500">kWh</span>
          </div>
          <div class="mt-1 text-[10px] sm:text-xs text-amber-700 font-semibold flex items-center gap-1 truncate">
            <span>សរុប៖ ${{ totalElectricityCost.toFixed(2) }}</span>
          </div>
        </CardContent>
      </Card>

      <!-- KPI 3: Water Usage -->
      <Card class="border-slate-200/80 shadow-2xs bg-white hover:bg-sky-50/30 hover:border-sky-300 transition-all duration-200 hover:shadow-xs cursor-default">
        <CardContent class="p-3.5 sm:p-5">
          <div class="flex items-center justify-between gap-1">
            <span class="text-[11px] sm:text-xs font-medium text-slate-500 truncate">ទឹកស្អាតប្រើសរុប (Water)</span>
            <div class="h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-sky-100 text-sky-700 flex items-center justify-center shrink-0">
              <Droplets class="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </div>
          <div class="mt-2 flex flex-wrap items-baseline gap-1 sm:gap-2">
            <div class="text-xl sm:text-2xl font-bold font-mono text-slate-900">{{ totalWaterM3.toLocaleString() }}</div>
            <span class="text-[11px] sm:text-xs text-slate-500">m³</span>
          </div>
          <div class="mt-1 text-[10px] sm:text-xs text-sky-700 font-semibold flex items-center gap-1 truncate">
            <span>សរុប៖ ${{ totalWaterCost.toFixed(2) }}</span>
          </div>
        </CardContent>
      </Card>

      <!-- KPI 4: Pending & Anomalies -->
      <Card class="border-slate-200/80 shadow-2xs bg-white hover:bg-rose-50/30 hover:border-rose-300 transition-all duration-200 hover:shadow-xs cursor-default">
        <CardContent class="p-3.5 sm:p-5">
          <div class="flex items-center justify-between gap-1">
            <span class="text-[11px] sm:text-xs font-medium text-slate-500 truncate">មិនទាន់កត់ & មិនប្រក្រតី</span>
            <div class="h-7 w-7 sm:h-8 sm:w-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <AlertTriangle class="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </div>
          <div class="mt-2 flex flex-wrap items-baseline gap-1 sm:gap-2">
            <div class="text-xl sm:text-2xl font-bold text-rose-700">{{ pendingReadingsCount }}</div>
            <span class="text-[11px] sm:text-xs text-slate-500">នៅសល់មិនទាន់កត់</span>
          </div>
          <div class="mt-1 text-[10px] sm:text-xs text-slate-500 flex items-center gap-1.5 truncate">
            <span class="inline-block h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-rose-500 shrink-0"></span>
            <span class="truncate">{{ anomalyReadingsCount }} ករណីកើនខ្ពស់ខុសប្រក្រតី</span>
          </div>
        </CardContent>
      </Card>
    </div>

    <!-- Navigation Tabs -->
    <div class="border-b border-slate-200 pb-2">
      <AppTabs v-model="activeTab" :items="tabItems" variant="pill" size="sm" />
    </div>

    <!-- ======================================================== -->
    <!-- TAB 1: MONTHLY READINGS (FAST BATCH ENTRY TABLE) -->
    <!-- ======================================================== -->
    <div v-if="activeTab === 'readings'" class="space-y-4">
      <!-- Search & Filters Toolbar -->
      <Card class="border-slate-200/80 shadow-2xs">
        <CardContent class="p-4 space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            <!-- Property Selector -->
            <div class="space-y-1">
              <label class="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">អចលនទ្រព្យ</label>
              <AppSelect v-model="selectedProperty" :options="propertyOptions" size="sm" />
            </div>

            <!-- Month / Period Selector -->
            <div class="space-y-1">
              <label class="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">ខែគិតលុយ (Billing
                Cycle)</label>
              <AppSelect v-model="selectedMonth" :options="monthOptions" size="sm" />
            </div>

            <!-- Utility Type Selector -->
            <div class="space-y-1">
              <label class="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">ប្រភេទ Utility</label>
              <AppSelect v-model="selectedUtilityType" :options="utilityTypeOptions" size="sm" />
            </div>

            <!-- Status Selector -->
            <div class="space-y-1">
              <label class="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">ស្ថានភាពកត់ត្រា</label>
              <AppSelect v-model="selectedStatus" :options="statusFilterOptions" size="sm" />
            </div>
          </div>

          <!-- Search Query Bar -->
          <div class="flex items-center gap-3 pt-1">
            <div class="relative flex-1">
              <Search class="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input v-model="searchQuery" placeholder="ស្វែងរកតាមបន្ទប់ (Room), ឈ្មោះអ្នកជួល, ឬកូដកុងទ័រ..."
                class="pl-9 h-9 text-xs" />
            </div>
            <Button variant="outline" size="sm" @click="
              selectedProperty = 'all';
            selectedUtilityType = 'all';
            selectedStatus = 'all';
            searchQuery = '';
            ">
              <RefreshCw class="h-3.5 w-3.5 mr-1" />
              Reset Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      <!-- Room Readings Card Grid -->
      <div v-if="groupedRooms.length > 0" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <Card v-for="room in groupedRooms" :key="room.roomNumber" :class="[
          'group border transition-all duration-200 shadow-2xs hover:shadow-md cursor-pointer',
          room.hasAnomaly
            ? 'border-rose-300 ring-1 ring-rose-200/70 bg-rose-50/15 hover:bg-rose-50/35 hover:border-rose-400'
            : room.isAllRecorded
              ? 'border-emerald-200/80 hover:border-emerald-300 bg-white hover:bg-emerald-50/25'
              : 'border-slate-200/90 hover:border-slate-300 bg-white hover:bg-slate-50/90'
        ]">
          <!-- Room Card Header -->
          <CardHeader class="p-4 pb-3 border-b border-slate-100 flex flex-row items-start justify-between space-y-0">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-base font-bold text-slate-900 font-mono">បន្ទប់ {{ room.roomNumber }}</span>
                <span class="text-[11px] text-slate-400">•</span>
                <span class="text-xs text-slate-500 font-medium">{{ room.propertyName }}</span>
              </div>
              <p class="text-xs text-slate-600 mt-1 flex items-center gap-1.5">
                <User class="h-3.5 w-3.5 text-slate-400 shrink-0" />
                <span class="font-medium truncate">{{ room.tenantName }}</span>
              </p>
            </div>

            <Badge :variant="room.hasAnomaly
              ? 'outlineDestructive'
              : room.isAllRecorded
                ? 'outlineSuccess'
                : 'outlineWarning'
              ">
              {{
                room.hasAnomaly
                  ? 'មិនប្រក្រតី'
                  : room.isAllRecorded
                    ? 'កត់រួចរាល់'
                    : 'នៅសល់មិនទាន់កត់'
              }}
            </Badge>
          </CardHeader>

          <!-- Room Card Content: Meter Readings for Electricity & Water -->
          <CardContent class="p-4 space-y-3">
            <div v-for="row in room.readings" :key="row.id" :class="[
              'p-3 rounded-xl border transition-colors',
              row.utilityType === 'electricity'
                ? 'bg-amber-50/40 border-amber-200/70 hover:bg-amber-50/70'
                : 'bg-sky-50/40 border-sky-200/70 hover:bg-sky-50/70',
              isRowNegative(row) ? 'bg-rose-50 border-rose-300 hover:bg-rose-100/50' : ''
            ]">
              <!-- Utility Header Line -->
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-1.5">
                  <div :class="[
                    'h-6 w-6 rounded-md flex items-center justify-center shrink-0',
                    row.utilityType === 'electricity' ? 'bg-amber-100 text-amber-700' : 'bg-sky-100 text-sky-700'
                  ]">
                    <Zap v-if="row.utilityType === 'electricity'" class="h-3.5 w-3.5" />
                    <Droplets v-else class="h-3.5 w-3.5" />
                  </div>
                  <span class="text-xs font-bold"
                    :class="row.utilityType === 'electricity' ? 'text-amber-800' : 'text-sky-800'">
                    {{ row.utilityType === 'electricity' ? 'អគ្គិសនី' : 'ទឹកស្អាត' }}
                  </span>
                  <span class="font-mono text-[11px] text-slate-500">({{ row.meterCode }})</span>
                </div>

                <span class="font-mono text-[11px] text-slate-400 font-medium">
                  {{ row.currency === 'KHR' ? row.ratePerUnit.toLocaleString() + ' ៛' : '$' + row.ratePerUnit }}/{{ row.unitName }}
                </span>
              </div>

              <!-- CASE 1: PER-PERSON WATER BILLING (e.g. 10,000៛/person or 8,000៛/person) -->
              <div v-if="row.billingMethod === 'per_person'" class="p-2.5 bg-white/90 rounded-lg border border-sky-200/80 space-y-1.5">
                <div class="flex items-center justify-between text-xs">
                  <span class="text-slate-600 flex items-center gap-1.5">
                    <User class="h-3.5 w-3.5 text-sky-600" />
                    <span>អ្នកស្នាក់នៅជាក់ស្តែង៖</span>
                    <b class="text-slate-900 font-mono">{{ row.occupantsCount || 1 }} នាក់</b>
                  </span>
                  <span class="text-xs font-bold text-sky-700 font-mono">
                    {{ row.ratePerUnit.toLocaleString() }} {{ row.currency === 'KHR' ? '៛' : '$' }}/នាក់
                  </span>
                </div>
                <div class="pt-1.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span class="text-[11px] text-slate-400">គិតតាមក្បាលមនុស្ស (ស្វ័យប្រវត្តិ)</span>
                  <span class="text-xs font-bold font-mono text-emerald-700">
                    ${{ calculateCost(row).toFixed(2) }}
                    <span v-if="row.currency === 'KHR'" class="text-[10px] font-normal text-slate-400">
                      ({{ ((row.occupantsCount || 1) * row.ratePerUnit).toLocaleString() }} ៛)
                    </span>
                  </span>
                </div>
              </div>

              <!-- CASE 2: METERED ELECTRICITY OR WATER -->
              <template v-else>
                <!-- Inputs & Computation Block -->
                <div class="grid grid-cols-2 gap-2 text-xs">
                  <!-- Previous Reading -->
                  <div class="bg-white/80 p-2 rounded-lg border border-slate-200/70">
                    <div class="text-[10px] text-slate-400">លេខចាស់ (Previous)</div>
                    <div class="font-mono font-bold text-slate-700 mt-0.5">
                      {{ row.prevReading }} <span class="text-[10px] font-normal text-slate-400">{{ row.unitName }}</span>
                    </div>
                  </div>

                  <!-- Current Reading Editable Input -->
                  <div :class="[
                    'p-2 rounded-lg border transition-all',
                    isRowNegative(row)
                      ? 'bg-rose-50 border-rose-300 ring-1 ring-rose-200'
                      : isRowModified(row)
                        ? 'bg-emerald-50/50 border-emerald-400 ring-1 ring-emerald-200'
                        : 'bg-white border-slate-200/90'
                  ]">
                    <div class="flex items-center justify-between text-[10px] font-semibold">
                      <span :class="isRowNegative(row) ? 'text-rose-700' : isRowModified(row) ? 'text-emerald-700' : 'text-slate-500'">
                        {{ isRowModified(row) ? 'លេខថ្មី (មិនទាន់ Save)' : 'លេខថ្មី (Current Input)' }}
                      </span>
                      <span v-if="isRowModified(row)" class="text-[9px] text-emerald-600 font-normal">
                        Enter ឬ ✓
                      </span>
                    </div>

                    <div class="flex items-center gap-1.5 mt-0.5">
                      <Input
                        v-model.number="tempInputs[row.id]"
                        type="number"
                        step="any"
                        placeholder="លេខថ្មី..."
                        :class="[
                          'h-7 text-xs font-mono font-bold text-center w-full px-1 bg-transparent',
                          isRowNegative(row)
                            ? 'text-rose-700'
                            : isRowModified(row)
                              ? 'text-emerald-800'
                              : 'text-slate-900'
                        ]"
                        @keydown.enter="saveReading(row)"
                      />
                      <span class="text-[10px] text-slate-500 font-mono shrink-0">{{ row.unitName }}</span>

                      <!-- Save / Update Button (Direct Save with Toast) -->
                      <Button
                        v-if="isRowModified(row)"
                        variant="primary"
                        size="icon-xs"
                        class="h-6 w-6 rounded-md shrink-0 shadow-xs"
                        :disabled="isRowNegative(row)"
                        title="ចុចដើម្បីរក្សាទុក (Save)"
                        @click.stop="saveReading(row)"
                      >
                        <Check class="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </div>

                <!-- Anomaly Alert -->
                <div v-if="isRowNegative(row)"
                  class="mt-1.5 flex items-center gap-1 text-[11px] text-rose-700 font-medium">
                  <AlertTriangle class="h-3 w-3 shrink-0" />
                  <span>លេខថ្មីមិនអាចតូចជាងលេខចាស់ ({{ row.prevReading }})</span>
                </div>

                <!-- Calculated Usage & Amount -->
                <div class="mt-2 pt-2 border-t border-slate-200/50 flex items-center justify-between text-xs">
                  <div class="text-slate-500 text-[11px]">
                    ប្រើប្រាស់៖
                    <span v-if="tempInputs[row.id] !== null && tempInputs[row.id] !== undefined" class="font-mono font-bold text-slate-800">
                      {{ calculateConsumption(row) }} {{ row.unitName }}
                    </span>
                    <span v-else class="text-slate-400 font-normal">មិនទាន់កត់</span>
                  </div>
                  <div class="font-mono font-bold">
                    <span v-if="tempInputs[row.id] !== null && tempInputs[row.id] !== undefined" class="text-emerald-700">
                      ${{ calculateCost(row).toFixed(2) }}
                    </span>
                    <span v-else class="text-slate-300">-</span>
                  </div>
                </div>
              </template>
            </div>
          </CardContent>

          <!-- Room Card Footer -->
          <CardFooter
            class="p-3.5 pt-2.5 border-t border-slate-100 bg-slate-50/50 group-hover:bg-slate-100/50 transition-colors flex items-center justify-between text-xs">
            <span class="text-slate-500 text-[11px]">សរុបទឹក-ភ្លើងបន្ទប់នេះ៖</span>
            <span class="text-sm font-bold font-mono text-slate-900">
              ${{ room.totalRoomCost.toFixed(2) }}
            </span>
          </CardFooter>
        </Card>
      </div>

      <!-- Empty State -->
      <div v-else class="rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center">
        <div class="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
          <Search class="h-6 w-6" />
        </div>
        <h3 class="mt-3 text-sm font-semibold text-slate-900">រកមិនឃើញទិន្នន័យបន្ទប់</h3>
        <p class="mt-1 text-xs text-slate-500">
          មិនមានកុងទ័រ ឬបន្ទប់ដែលត្រូវនឹងលក្ខខណ្ឌស្វែងរករបស់អ្នកឡើយ។
        </p>
      </div>
    </div>

    <!-- ======================================================== -->
    <!-- TAB 2: UTILITY RATES & PRICING -->
    <!-- ======================================================== -->
    <div v-else-if="activeTab === 'rates'" class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 class="text-base font-bold text-slate-900">អត្រាតម្លៃទឹក-ភ្លើង & សេវាបន្ថែម (Rates & Pricing)</h3>
          <p class="text-xs text-slate-500">កំណត់ថ្លៃឯកតាប្រចាំអគារ ជាមួយនឹងប្រវត្តិការពារកុំឲ្យប៉ះពាល់ខែចាស់</p>
        </div>
        <Button variant="primary" size="sm" @click="openRateDialog()">
          <Plus class="h-4 w-4 mr-1.5" />
          បន្ថែមអត្រាតម្លៃថ្មី
        </Button>
      </div>

      <!-- Rate Cards Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card v-for="rate in rateCards" :key="rate.id"
          class="border-slate-200/80 shadow-2xs hover:border-slate-300 bg-white hover:bg-slate-50/80 hover:shadow-md transition-all duration-200 cursor-pointer">
          <CardHeader class="p-5 pb-3 border-b border-slate-100 flex flex-row items-center justify-between space-y-0">
            <div class="flex items-center gap-2.5">
              <div :class="[
                'h-8 w-8 rounded-lg flex items-center justify-center',
                rate.utilityType === 'electricity'
                  ? 'bg-amber-100 text-amber-700'
                  : rate.utilityType === 'water'
                    ? 'bg-sky-100 text-sky-700'
                    : 'bg-emerald-100 text-emerald-700'
              ]">
                <Zap v-if="rate.utilityType === 'electricity'" class="h-4 w-4" />
                <Droplets v-else-if="rate.utilityType === 'water'" class="h-4 w-4" />
                <Layers v-else class="h-4 w-4" />
              </div>
              <div>
                <CardTitle class="text-sm font-bold text-slate-900 capitalize">
                  {{ rate.utilityType }}
                </CardTitle>
                <CardDescription class="text-[11px] text-slate-500">
                  {{ rate.propertyName }}
                </CardDescription>
              </div>
            </div>
            <div class="flex items-center gap-1.5">
              <Badge v-if="rate.billingMethod === 'per_person'" variant="outlineInfo" class="text-[10px]">
                គិតតាមចំនួនមនុស្ស
              </Badge>
              <Badge v-else-if="rate.billingMethod === 'fixed_room'" variant="secondary" class="text-[10px]">
                ម៉ៅដាច់បន្ទប់
              </Badge>
              <Button variant="ghost" size="icon-xs" @click="openRateDialog(rate)">
                <Edit class="h-3.5 w-3.5 text-slate-500" />
              </Button>
            </div>
          </CardHeader>

          <CardContent class="p-5 space-y-3">
            <div class="flex items-baseline justify-between">
              <span class="text-xs text-slate-500">តម្លៃក្នុង ១ {{ rate.unitName }}</span>
              <span class="text-2xl font-bold font-mono text-slate-900">
                <template v-if="rate.currency === 'KHR'">
                  {{ rate.ratePerUnit.toLocaleString() }} <span class="text-sm font-normal text-slate-500">៛</span>
                </template>
                <template v-else>
                  ${{ rate.ratePerUnit.toFixed(2) }}
                </template>
              </span>
            </div>

            <div class="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>ចាប់ផ្តើមអនុវត្ត៖</span>
              <span class="font-mono font-medium text-slate-700">{{ rate.effectiveDate }}</span>
            </div>

            <div v-if="rate.note" class="text-[11px] text-slate-400 italic">
              "{{ rate.note }}"
            </div>
          </CardContent>
        </Card>
      </div>
    </div>

    <!-- ========================================== -->
    <!-- DIALOG MODALS -->
    <!-- ========================================== -->
    <RateConfigDialog v-model:open="isRateDialogOpen" :rate="activeRate" @save="saveRate" />
  </div>
</template>
