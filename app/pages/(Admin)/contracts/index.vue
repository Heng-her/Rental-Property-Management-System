<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  FileText,
  FilePlus,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  XCircle,
  Building2,
  DoorOpen,
  Calendar,
  DollarSign,
  ShieldCheck,
  RefreshCw,
  MoreVertical,
  Edit,
  Trash2,
  User,
  Phone,
  LayoutGrid,
  List,
  Eye,
  Check
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import AppSelect from '~/components/ui/AppSelect.vue'
import Input from '~/components/ui/input/Input.vue'
import TelegramButton from '~/components/ui/TelegramButton.vue'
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
import ContractDialog, { type ContractFormData } from '~/components/contracts/ContractDialog.vue'
import ContractRenewDialog, { type ContractRenewTarget } from '~/components/contracts/ContractRenewDialog.vue'
import ContractTerminateDialog, { type ContractTerminateTarget } from '~/components/contracts/ContractTerminateDialog.vue'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'កិច្ចសន្យាជួល (Rental Contracts) - SmartRent'
})

export interface ContractItem {
  id: string
  contractNumber: string
  tenantId?: string
  tenantName: string
  tenantPhone: string
  propertyName: string
  roomNumber: string
  floorNumber: number
  roomType: string
  startDate: string
  endDate: string
  rentPrice: number
  depositAmount: number
  depositStatus: 'Holding' | 'Refunded' | 'Deducted'
  paymentDueDay: number
  status: 'Active' | 'Expiring' | 'Expired' | 'Terminated' | 'Pending'
  note?: string
}

// Initial Mock Contracts
const contracts = ref<ContractItem[]>([
  {
    id: 'CTR-2026-001',
    contractNumber: 'CTR-2026-001',
    tenantName: 'សុខ ចាន់ដារ៉ា (Sok Chandara)',
    tenantPhone: '012 889 977',
    propertyName: 'Whispering Pines Estate',
    roomNumber: 'A-101',
    floorNumber: 1,
    roomType: 'Studio Deluxe',
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    rentPrice: 280,
    depositAmount: 280,
    depositStatus: 'Holding',
    paymentDueDay: 5,
    status: 'Active',
    note: 'កិច្ចសន្យា ១ ឆ្នាំ បង់ប្រាក់ត្រឹមថ្ងៃទី ៥ រៀងរាល់ខែ'
  },
  {
    id: 'CTR-2026-002',
    contractNumber: 'CTR-2026-002',
    tenantName: 'គង់ ពិសិដ្ឋ (Kong Piseth)',
    tenantPhone: '098 776 543',
    propertyName: 'Whispering Pines Estate',
    roomNumber: 'A-102',
    floorNumber: 1,
    roomType: '1-Bedroom Standard',
    startDate: '2026-02-15',
    endDate: '2027-02-14',
    rentPrice: 310,
    depositAmount: 310,
    depositStatus: 'Holding',
    paymentDueDay: 5,
    status: 'Active',
    note: 'រៀបចំកិច្ចសន្យាថ្មី'
  },
  {
    id: 'CTR-2025-018',
    contractNumber: 'CTR-2025-018',
    tenantName: 'ម៉េង ស្រីពៅ (Meng Sreypov)',
    tenantPhone: '087 654 321',
    propertyName: 'Whispering Pines Estate',
    roomNumber: 'A-201',
    floorNumber: 2,
    roomType: '2-Bedroom Family',
    startDate: '2025-11-20',
    endDate: '2026-11-20',
    rentPrice: 290,
    depositAmount: 290,
    depositStatus: 'Holding',
    paymentDueDay: 1,
    status: 'Expiring',
    note: 'នៅសល់ ១៥ ថ្ងៃទៀតផុតកំណត់ ត្រូវទាក់ទង renew'
  },
  {
    id: 'CTR-2026-005',
    contractNumber: 'CTR-2026-005',
    tenantName: 'អ៊ុំ សារ៉ាត (Oum Sarath)',
    tenantPhone: '070 556 677',
    propertyName: 'Whispering Pines Estate',
    roomNumber: 'A-301',
    floorNumber: 3,
    roomType: '1-Bedroom Pentview',
    startDate: '2026-03-01',
    endDate: '2027-02-28',
    rentPrice: 270,
    depositAmount: 270,
    depositStatus: 'Holding',
    paymentDueDay: 5,
    status: 'Active'
  },
  {
    id: 'CTR-2026-008',
    contractNumber: 'CTR-2026-008',
    tenantName: 'ចេង លីណា (Cheng Lina)',
    tenantPhone: '096 332 211',
    propertyName: 'Whispering Pines Estate',
    roomNumber: 'A-204',
    floorNumber: 2,
    roomType: 'Studio Budget',
    startDate: '2026-11-15',
    endDate: '2027-11-14',
    rentPrice: 260,
    depositAmount: 100,
    depositStatus: 'Holding',
    paymentDueDay: 15,
    status: 'Pending',
    note: 'រង់ចាំចូលនៅថ្ងៃទី ១៥'
  },
  {
    id: 'CTR-2025-004',
    contractNumber: 'CTR-2025-004',
    tenantName: 'វ៉ាន់ ធារ៉ា (Vann Theara)',
    tenantPhone: '011 223 344',
    propertyName: 'Horizon Vista Estates',
    roomNumber: 'B-105',
    floorNumber: 1,
    roomType: '2-Bedroom Deluxe',
    startDate: '2025-05-01',
    endDate: '2026-05-01',
    rentPrice: 350,
    depositAmount: 350,
    depositStatus: 'Refunded',
    paymentDueDay: 1,
    status: 'Expired',
    note: 'បានសងប្រាក់កក់ និងបញ្ចប់កិច្ចសន្យា'
  }
])

// Filters & Search
const searchQuery = ref('')
const selectedProperty = ref('All')
const selectedStatus = ref('All')
const viewMode = ref<'table' | 'grid'>('table')

// Modal States
const isContractModalOpen = ref(false)
const selectedContractForEdit = ref<ContractFormData | null>(null)

const isRenewModalOpen = ref(false)
const renewTargetContract = ref<ContractRenewTarget | null>(null)

const isTerminateModalOpen = ref(false)
const terminateTargetContract = ref<ContractTerminateTarget | null>(null)

// Toast Alert
const alertMessage = ref('')
function showAlert(msg: string) {
  alertMessage.value = msg
  setTimeout(() => {
    alertMessage.value = ''
  }, 3500)
}

// KPI Statistics
const stats = computed(() => {
  const total = contracts.value.length
  const active = contracts.value.filter((c) => c.status === 'Active').length
  const expiring = contracts.value.filter((c) => c.status === 'Expiring').length
  const totalDeposit = contracts.value
    .filter((c) => c.depositStatus === 'Holding')
    .reduce((sum, c) => sum + (c.depositAmount || 0), 0)

  return { total, active, expiring, totalDeposit }
})

// Filtered Contracts
const filteredContracts = computed(() => {
  return contracts.value.filter((c) => {
    const q = searchQuery.value.trim().toLowerCase()
    const matchesSearch =
      !q ||
      c.contractNumber.toLowerCase().includes(q) ||
      c.tenantName.toLowerCase().includes(q) ||
      c.tenantPhone.includes(q) ||
      c.roomNumber.toLowerCase().includes(q) ||
      c.propertyName.toLowerCase().includes(q)

    const matchesProperty =
      selectedProperty.value === 'All' || c.propertyName === selectedProperty.value
    const matchesStatus =
      selectedStatus.value === 'All' || c.status === selectedStatus.value

    return matchesSearch && matchesProperty && matchesStatus
  })
})

function getStatusBadge(status: ContractItem['status']) {
  switch (status) {
    case 'Active':
      return { label: 'កំពុងសកម្ម (Active)', variant: 'outlineSuccess' as const, dotClass: 'bg-emerald-500' }
    case 'Expiring':
      return { label: 'ជិតផុតកំណត់ (Expiring Soon)', variant: 'outlineWarning' as const, dotClass: 'bg-amber-500' }
    case 'Expired':
      return { label: 'ផុតកំណត់ (Expired)', variant: 'outline' as const, dotClass: 'bg-slate-400' }
    case 'Terminated':
      return { label: 'បានបញ្ចប់ (Terminated)', variant: 'outlineDestructive' as const, dotClass: 'bg-rose-500' }
    case 'Pending':
    default:
      return { label: 'រង់ចាំចូលនៅ (Pending)', variant: 'outlineInfo' as const, dotClass: 'bg-sky-500' }
  }
}

function getDepositBadge(status: ContractItem['depositStatus']) {
  switch (status) {
    case 'Holding':
      return { label: 'កំពុងរក្សាទុក', variant: 'outlineSuccess' as const }
    case 'Refunded':
      return { label: 'បានសងត្រឡប់', variant: 'outline' as const }
    case 'Deducted':
    default:
      return { label: 'កាត់កងការខូចខាត', variant: 'outlineWarning' as const }
  }
}

// Handlers for Add/Edit
function openCreateModal() {
  selectedContractForEdit.value = null
  isContractModalOpen.value = true
}

function openEditModal(contract: ContractItem) {
  selectedContractForEdit.value = {
    id: contract.id,
    contractNumber: contract.contractNumber,
    tenantName: contract.tenantName,
    tenantPhone: contract.tenantPhone,
    propertyName: contract.propertyName,
    roomNumber: contract.roomNumber,
    startDate: contract.startDate,
    endDate: contract.endDate,
    rentPrice: contract.rentPrice,
    depositAmount: contract.depositAmount,
    depositStatus: contract.depositStatus,
    paymentDueDay: contract.paymentDueDay,
    status: contract.status,
    note: contract.note
  }
  isContractModalOpen.value = true
}

function handleSaveContract(payload: { data: ContractFormData; isEdit: boolean }) {
  if (payload.isEdit && payload.data.id) {
    const idx = contracts.value.findIndex((c) => c.id === payload.data.id)
    if (idx !== -1) {
      const existing = contracts.value[idx]
      if (existing) {
        contracts.value[idx] = {
          ...existing,
          ...payload.data,
          floorNumber: existing.floorNumber ?? 1,
          roomType: existing.roomType ?? 'Standard Room'
        }
      }
      showAlert(`បានកែប្រែកិច្ចសន្យា ${payload.data.contractNumber} ដោយជោគជ័យ!`)
    }
  } else {
    const newId = `CTR-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`
    contracts.value.unshift({
      ...payload.data,
      id: newId,
      floorNumber: 1,
      roomType: 'Studio Deluxe'
    })
    showAlert(`បានបង្កើតកិច្ចសន្យាថ្មី ${payload.data.contractNumber} ដោយជោគជ័យ!`)
  }
}

// Handlers for Renew
function openRenewModal(contract: ContractItem) {
  renewTargetContract.value = {
    id: contract.id,
    contractNumber: contract.contractNumber,
    tenantName: contract.tenantName,
    roomNumber: contract.roomNumber,
    propertyName: contract.propertyName,
    currentEndDate: contract.endDate,
    rentPrice: contract.rentPrice
  }
  isRenewModalOpen.value = true
}

function handleRenewContract(payload: { contractId: string; newEndDate: string; newRentPrice: number }) {
  const target = contracts.value.find((c) => c.id === payload.contractId)
  if (target) {
    target.endDate = payload.newEndDate
    target.rentPrice = payload.newRentPrice
    target.status = 'Active'
    showAlert(`បានបន្តកិច្ចសន្យា ${target.contractNumber} រហូតដល់ថ្ងៃទី ${payload.newEndDate} រួចរាល់!`)
  }
}

// Handlers for Terminate
function openTerminateModal(contract: ContractItem) {
  terminateTargetContract.value = {
    id: contract.id,
    contractNumber: contract.contractNumber,
    tenantName: contract.tenantName,
    roomNumber: contract.roomNumber,
    propertyName: contract.propertyName,
    depositAmount: contract.depositAmount
  }
  isTerminateModalOpen.value = true
}

function handleTerminateContract(payload: { contractId: string; terminationDate: string; refundAmount: number }) {
  const target = contracts.value.find((c) => c.id === payload.contractId)
  if (target) {
    target.status = 'Terminated'
    target.endDate = payload.terminationDate
    target.depositStatus = payload.refundAmount > 0 ? 'Refunded' : 'Deducted'
    showAlert(`បានបញ្ចប់កិច្ចសន្យា ${target.contractNumber} និងទូទាត់ប្រាក់កក់ $${payload.refundAmount} រួចរាល់!`)
  }
}
</script>

<template>
  <div class="space-y-6">
    <!-- Success Toast Alert -->
    <div
      v-if="alertMessage"
      class="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-slate-900 text-white px-4 py-3 text-xs font-semibold shadow-xl border border-slate-800 animate-in fade-in slide-in-from-bottom-3"
    >
      <Check class="h-4 w-4 text-emerald-400 shrink-0" />
      <span>{{ alertMessage }}</span>
    </div>

    <!-- Header Section -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <FileText class="h-6 w-6 text-emerald-600" />
          <span>កិច្ចសន្យាជួល (Rental Contracts)</span>
        </h1>
        <p class="text-xs sm:text-sm text-slate-500 mt-1">
          គ្រប់គ្រងកិច្ចសន្យាជួលបន្ទប់ ប្រាក់កក់ធានា រយៈពេលស្នាក់នៅ ការបន្ត និងការបញ្ចប់កិច្ចសន្យា
        </p>
      </div>

      <div class="flex items-center gap-2">
        <Button
          variant="primary"
          size="sm"
          class="gap-1.5 shadow-sm"
          @click="openCreateModal"
        >
          <FilePlus class="h-4 w-4" />
          <span>+ បង្កើតកិច្ចសន្យាថ្មី (New Contract)</span>
        </Button>
      </div>
    </div>

    <!-- KPI Summary Cards (4 Cards) -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
      <!-- Total Contracts -->
      <div class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs">
        <div class="flex items-center justify-between text-slate-500 mb-2">
          <span class="text-xs font-semibold">កិច្ចសន្យាសរុប</span>
          <div class="h-8 w-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600">
            <FileText class="h-4 w-4" />
          </div>
        </div>
        <div class="text-xl sm:text-2xl font-extrabold text-slate-900">
          {{ stats.total }}
        </div>
        <p class="text-[11px] text-slate-400 mt-1">កិច្ចសន្យាទាំងអស់ក្នុងប្រព័ន្ធ</p>
      </div>

      <!-- Active Contracts -->
      <div class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs">
        <div class="flex items-center justify-between text-slate-500 mb-2">
          <span class="text-xs font-semibold">កំពុងសកម្ម</span>
          <div class="h-8 w-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <CheckCircle2 class="h-4 w-4" />
          </div>
        </div>
        <div class="text-xl sm:text-2xl font-extrabold text-emerald-600">
          {{ stats.active }}
        </div>
        <p class="text-[11px] text-emerald-600/80 mt-1">អ្នកជួលកំពុងស្នាក់នៅ</p>
      </div>

      <!-- Expiring Soon -->
      <div class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs">
        <div class="flex items-center justify-between text-slate-500 mb-2">
          <span class="text-xs font-semibold">ជិតផុតកំណត់</span>
          <div class="h-8 w-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
            <AlertTriangle class="h-4 w-4" />
          </div>
        </div>
        <div class="text-xl sm:text-2xl font-extrabold text-amber-600">
          {{ stats.expiring }}
        </div>
        <p class="text-[11px] text-amber-600/80 mt-1">ផុតកំណត់ក្នុង ៣០ ថ្ងៃ</p>
      </div>

      <!-- Active Deposits -->
      <div class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs">
        <div class="flex items-center justify-between text-slate-500 mb-2">
          <span class="text-xs font-semibold">ប្រាក់កក់កំពុងកាន់កាប់</span>
          <div class="h-8 w-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <ShieldCheck class="h-4 w-4" />
          </div>
        </div>
        <div class="text-xl sm:text-2xl font-extrabold text-blue-600">
          ${{ stats.totalDeposit.toLocaleString() }}
        </div>
        <p class="text-[11px] text-slate-400 mt-1">ប្រាក់កក់ធានារបស់អ្នកជួល</p>
      </div>
    </div>

    <!-- Filters & Search Toolbar -->
    <div class="rounded-2xl border border-slate-200/90 bg-white p-3.5 sm:p-4 shadow-2xs space-y-3">
      <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <!-- Search Input -->
        <div class="relative flex-1">
          <Search class="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="ស្វែងរកតាមលេខកិច្ចសន្យា, ឈ្មោះអ្នកជួល, លេខបន្ទប់, ឬទូរស័ព្ទ..."
            class="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:bg-white transition"
          />
        </div>

        <div class="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <!-- Property Filter -->
          <div class="w-full sm:w-52">
            <AppSelect
              v-model="selectedProperty"
              prefix="អចលនទ្រព្យ៖"
              :options="[
                { label: 'ទាំងអស់ (All Properties)', value: 'All' },
                { label: 'Whispering Pines Estate', value: 'Whispering Pines Estate' },
                { label: 'Horizon Vista Estates', value: 'Horizon Vista Estates' },
                { label: 'Rose Garden Apartments', value: 'Rose Garden Apartments' }
              ]"
            />
          </div>

          <!-- Status Filter -->
          <div class="w-full sm:w-44">
            <AppSelect
              v-model="selectedStatus"
              prefix="ស្ថានភាព៖"
              :options="[
                { label: 'ទាំងអស់ (All)', value: 'All' },
                { label: 'កំពុងសកម្ម (Active)', value: 'Active' },
                { label: 'ជិតផុតកំណត់ (Expiring)', value: 'Expiring' },
                { label: 'ផុតកំណត់ (Expired)', value: 'Expired' },
                { label: 'បានបញ្ចប់ (Terminated)', value: 'Terminated' },
                { label: 'រង់ចាំចូលនៅ (Pending)', value: 'Pending' }
              ]"
            />
          </div>

          <!-- View Mode Toggle -->
          <div class="flex items-center border border-slate-200 rounded-xl p-0.5 bg-slate-50 shrink-0">
            <button
              type="button"
              :class="[
                'p-1.5 rounded-lg transition',
                viewMode === 'table' ? 'bg-white shadow-2xs text-emerald-600' : 'text-slate-400 hover:text-slate-700'
              ]"
              title="Table View"
              @click="viewMode = 'table'"
            >
              <List class="h-4 w-4" />
            </button>
            <button
              type="button"
              :class="[
                'p-1.5 rounded-lg transition',
                viewMode === 'grid' ? 'bg-white shadow-2xs text-emerald-600' : 'text-slate-400 hover:text-slate-700'
              ]"
              title="Grid View"
              @click="viewMode = 'grid'"
            >
              <LayoutGrid class="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- MAIN VIEW 1: TABLE VIEW (Standard Shadcn Table) -->
    <div
      v-if="viewMode === 'table'"
      class="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-2xs"
    >
      <div class="overflow-x-auto">
        <Table>
          <TableHeader class="bg-slate-50/70 border-b border-slate-100">
            <TableRow>
              <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
                កិច្ចសន្យា (Contract #)
              </TableHead>
              <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
                អ្នកជួល (Tenant)
              </TableHead>
              <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
                បន្ទប់ និងអចលនទ្រព្យ (Room & Property)
              </TableHead>
              <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
                រយៈពេលកិច្ចសន្យា (Lease Period)
              </TableHead>
              <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
                ថ្លៃជួល និងប្រាក់កក់ (Rent / Deposit)
              </TableHead>
              <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
                ស្ថានភាព (Status)
              </TableHead>
              <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5 text-right">
                សកម្មភាព (Actions)
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            <TableRow
              v-for="contract in filteredContracts"
              :key="contract.id"
              class="hover:bg-slate-50/80 transition-colors border-b border-slate-100 last:border-b-0"
            >
              <!-- Contract Number & Due Day -->
              <TableCell class="py-3 text-xs">
                <div class="font-bold text-slate-900 flex items-center gap-1.5">
                  <FileText class="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>{{ contract.contractNumber }}</span>
                </div>
                <div class="text-[11px] text-slate-400 mt-0.5">
                  បង់ត្រឹមថ្ងៃទី {{ contract.paymentDueDay }} នៃខែ
                </div>
              </TableCell>

              <!-- Tenant Info & Telegram -->
              <TableCell class="py-3 text-xs">
                <div class="font-semibold text-slate-800">
                  {{ contract.tenantName }}
                </div>
                <div class="flex items-center gap-2 mt-1">
                  <a
                    :href="`tel:${contract.tenantPhone}`"
                    class="text-slate-500 hover:text-emerald-600 text-[11px]"
                  >
                    {{ contract.tenantPhone }}
                  </a>
                  <TelegramButton :phone="contract.tenantPhone" size="xs" />
                </div>
              </TableCell>

              <!-- Room & Property -->
              <TableCell class="py-3 text-xs">
                <div class="flex items-center gap-1.5 font-semibold text-slate-800">
                  <DoorOpen class="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span>បន្ទប់ {{ contract.roomNumber }}</span>
                  <span class="text-slate-300">•</span>
                  <span class="text-slate-500 font-normal text-[11px]">{{ contract.roomType }}</span>
                </div>
                <div class="text-[11px] text-slate-400 mt-0.5 truncate max-w-xs">
                  {{ contract.propertyName }}
                </div>
              </TableCell>

              <!-- Lease Duration -->
              <TableCell class="py-3 text-xs">
                <div class="font-medium text-slate-800 flex items-center gap-1.5">
                  <Calendar class="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  <span>{{ contract.startDate }} ដល់ {{ contract.endDate }}</span>
                </div>
                <div v-if="contract.status === 'Expiring'" class="text-[11px] text-amber-600 font-semibold mt-0.5">
                  ⚠️ ជិតផុតកំណត់ក្នុងខែនេះ
                </div>
              </TableCell>

              <!-- Rent & Deposit -->
              <TableCell class="py-3 text-xs">
                <div class="font-bold text-emerald-700">
                  ${{ contract.rentPrice }} <span class="text-[11px] text-slate-400 font-normal">/ខែ</span>
                </div>
                <div class="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                  <span>កក់៖ ${{ contract.depositAmount }}</span>
                  <Badge
                    :variant="getDepositBadge(contract.depositStatus).variant"
                    size="xs"
                    class="text-[9px] px-1 py-0.2"
                  >
                    {{ getDepositBadge(contract.depositStatus).label }}
                  </Badge>
                </div>
              </TableCell>

              <!-- Status -->
              <TableCell class="py-3 text-xs">
                <Badge
                  :variant="getStatusBadge(contract.status).variant"
                  size="xs"
                  class="gap-1.5 py-0.5 px-2 font-medium"
                >
                  <span :class="['h-1.5 w-1.5 rounded-full shrink-0', getStatusBadge(contract.status).dotClass]" />
                  <span>{{ getStatusBadge(contract.status).label }}</span>
                </Badge>
              </TableCell>

              <!-- Action Menu -->
              <TableCell class="py-3 text-xs text-right">
                <div class="flex items-center justify-end gap-1">
                  <!-- Quick Renew Button for Expiring or Active contracts -->
                  <Button
                    v-if="contract.status === 'Active' || contract.status === 'Expiring'"
                    variant="outline"
                    size="xs"
                    class="h-7 text-xs text-emerald-700 border-emerald-200 hover:bg-emerald-50 gap-1 hidden sm:inline-flex"
                    @click="openRenewModal(contract)"
                  >
                    <RefreshCw class="h-3 w-3" />
                    <span>បន្តកិច្ចសន្យា</span>
                  </Button>

                  <DropdownMenu>
                    <DropdownMenuTrigger as-child>
                      <Button variant="ghost" size="icon-sm" class="text-slate-500 hover:text-slate-800">
                        <MoreVertical class="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" class="w-48">
                      <DropdownMenuItem class="cursor-pointer gap-2" @click="openRenewModal(contract)">
                        <RefreshCw class="h-4 w-4 text-emerald-600" />
                        <span>បន្តកិច្ចសន្យា (Renew)</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem class="cursor-pointer gap-2" @click="openEditModal(contract)">
                        <Edit class="h-4 w-4 text-slate-600" />
                        <span>កែប្រែព័ត៌មាន (Edit)</span>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        v-if="contract.status !== 'Terminated' && contract.status !== 'Expired'"
                        class="cursor-pointer gap-2 text-rose-600 focus:text-rose-600"
                        @click="openTerminateModal(contract)"
                      >
                        <XCircle class="h-4 w-4 text-rose-600" />
                        <span>បញ្ចប់កិច្ចសន្យា (Terminate)</span>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>

            <!-- Empty Row -->
            <TableEmpty v-if="filteredContracts.length === 0" :colspan="7">
              <div class="py-12 text-center space-y-2">
                <FileText class="h-8 w-8 text-slate-300 mx-auto" />
                <p class="text-sm font-semibold text-slate-700">រកមិនឃើញកិច្ចសន្យាទេ</p>
                <p class="text-xs text-slate-400">សូមសាកល្បងផ្លាស់ប្តូរពាក្យស្វែងរក ឬ Filter ខាងលើ</p>
              </div>
            </TableEmpty>
          </TableBody>
        </Table>
      </div>
    </div>

    <!-- MAIN VIEW 2: GRID / CARD VIEW -->
    <div
      v-else
      class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
    >
      <div
        v-for="contract in filteredContracts"
        :key="contract.id"
        class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all space-y-4"
      >
        <!-- Card Top Header -->
        <div class="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <div class="flex items-center gap-1.5 font-bold text-slate-900 text-sm">
              <FileText class="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{{ contract.contractNumber }}</span>
            </div>
            <p class="text-xs text-slate-400 mt-0.5 truncate">{{ contract.propertyName }}</p>
          </div>

          <Badge
            :variant="getStatusBadge(contract.status).variant"
            size="xs"
            class="gap-1.5 py-0.5 px-2"
          >
            <span :class="['h-1.5 w-1.5 rounded-full shrink-0', getStatusBadge(contract.status).dotClass]" />
            <span>{{ getStatusBadge(contract.status).label }}</span>
          </Badge>
        </div>

        <!-- Room & Tenant Box -->
        <div class="space-y-2.5 text-xs">
          <!-- Room -->
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2 text-slate-700">
              <DoorOpen class="h-4 w-4 text-slate-400" />
              <span class="font-semibold">បន្ទប់ {{ contract.roomNumber }}</span>
              <span class="text-slate-400 text-[11px]">({{ contract.roomType }})</span>
            </div>
            <span class="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60 text-xs">
              ${{ contract.rentPrice }}/ខែ
            </span>
          </div>

          <!-- Tenant -->
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2 text-slate-700">
              <User class="h-4 w-4 text-slate-400" />
              <span>{{ contract.tenantName }}</span>
            </div>
            <TelegramButton :phone="contract.tenantPhone" size="xs" />
          </div>

          <!-- Lease Duration -->
          <div class="flex items-center gap-2 text-slate-500 text-[11px] pt-1 border-t border-slate-50">
            <Calendar class="h-3.5 w-3.5 text-slate-400 shrink-0" />
            <span>{{ contract.startDate }} ដល់ {{ contract.endDate }}</span>
          </div>

          <!-- Deposit Info -->
          <div class="flex items-center justify-between text-[11px] text-slate-500">
            <span>ប្រាក់កក់ធានា៖ <strong class="text-slate-800">${{ contract.depositAmount }}</strong></span>
            <Badge :variant="getDepositBadge(contract.depositStatus).variant" size="xs" class="text-[9px]">
              {{ getDepositBadge(contract.depositStatus).label }}
            </Badge>
          </div>
        </div>

        <!-- Card Bottom Actions -->
        <div class="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <Button
            variant="outline"
            size="xs"
            class="text-xs text-slate-700 gap-1"
            @click="openEditModal(contract)"
          >
            <Edit class="h-3 w-3" />
            <span>កែប្រែ</span>
          </Button>

          <div class="flex items-center gap-1.5">
            <Button
              v-if="contract.status === 'Active' || contract.status === 'Expiring'"
              variant="outline"
              size="xs"
              class="text-xs text-emerald-700 border-emerald-200 hover:bg-emerald-50 gap-1"
              @click="openRenewModal(contract)"
            >
              <RefreshCw class="h-3 w-3" />
              <span>បន្តកិច្ចសន្យា</span>
            </Button>

            <Button
              v-if="contract.status !== 'Terminated' && contract.status !== 'Expired'"
              variant="destructive"
              size="xs"
              class="text-xs gap-1"
              @click="openTerminateModal(contract)"
            >
              <XCircle class="h-3 w-3" />
              <span>បញ្ចប់</span>
            </Button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modals -->
    <ContractDialog
      v-model:open="isContractModalOpen"
      :contract="selectedContractForEdit"
      @save="handleSaveContract"
    />

    <ContractRenewDialog
      v-model:open="isRenewModalOpen"
      :contract="renewTargetContract"
      @renew="handleRenewContract"
    />

    <ContractTerminateDialog
      v-model:open="isTerminateModalOpen"
      :contract="terminateTargetContract"
      @terminate="handleTerminateContract"
    />
  </div>
</template>
