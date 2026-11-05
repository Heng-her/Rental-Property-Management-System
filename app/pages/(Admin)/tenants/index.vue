<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  Users,
  UserCheck,
  Clock,
  AlertCircle,
  Plus,
  Search,
  Grid,
  List,
  Phone,
  Mail,
  DoorOpen,
  Calendar,
  Building2,
  MoreVertical,
  Edit,
  Trash2,
  ExternalLink,
  Send,
  CheckCircle2,
  FileText,
  ShieldAlert,
  ArrowRight
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import AppSelect from '~/components/ui/AppSelect.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import Input from '~/components/ui/input/Input.vue'
import AppAvatar from '~/components/ui/AppAvatar.vue'
import TelegramButton from '~/components/ui/TelegramButton.vue'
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
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator
} from '~/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '~/components/ui/dialog'
import TenantDialog, { type TenantFormData } from '~/components/tenants/TenantDialog.vue'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'អ្នកជួល (Tenants) - SmartRent'
})

export interface TenantItem {
  id: string
  name: string
  nameKh?: string
  phone: string
  email?: string
  gender: 'Male' | 'Female' | 'Other'
  address?: string
  propertyName: string
  roomNumber: string
  floorNumber?: number
  rentPrice: number
  depositAmount: number
  startDate: string
  endDate: string
  emergencyName?: string
  emergencyPhone?: string
  emergencyRelation?: string
  status: 'Active' | 'Expiring' | 'Expired' | 'Pending'
  hasUnpaidBalance?: boolean
}

// Initial Tenant Data
const tenants = ref<TenantItem[]>([
  {
    id: 't-101',
    name: 'សុខ ចាន់ដារ៉ា (Sok Chandara)',
    phone: '012 889 977',
    email: 'chandara.sok@gmail.com',
    gender: 'Male',
    address: 'ខេត្តកណ្តាល',
    propertyName: 'Whispering Pines Estate',
    roomNumber: 'A-101',
    floorNumber: 1,
    rentPrice: 280,
    depositAmount: 280,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    emergencyName: 'សុខ សុភា',
    emergencyPhone: '012 554 321',
    emergencyRelation: 'ឪពុក (Father)',
    status: 'Active',
    hasUnpaidBalance: false
  },
  {
    id: 't-102',
    name: 'គង់ ពិសិដ្ឋ (Kong Piseth)',
    phone: '098 776 543',
    email: 'piseth.kong@outlook.com',
    gender: 'Male',
    address: 'ខេត្តកំពង់ចាម',
    propertyName: 'Whispering Pines Estate',
    roomNumber: 'A-102',
    floorNumber: 1,
    rentPrice: 310,
    depositAmount: 310,
    startDate: '2026-02-15',
    endDate: '2027-02-14',
    emergencyName: 'គង់ សុខុម',
    emergencyPhone: '097 881 223',
    emergencyRelation: 'បងប្រុស (Brother)',
    status: 'Active',
    hasUnpaidBalance: false
  },
  {
    id: 't-103',
    name: 'ម៉េង ស្រីពៅ (Meng Sreypov)',
    phone: '087 654 321',
    email: 'sreypov.meng@yahoo.com',
    gender: 'Female',
    address: 'ខេត្តបាត់ដំបង',
    propertyName: 'Whispering Pines Estate',
    roomNumber: 'A-201',
    floorNumber: 2,
    rentPrice: 290,
    depositAmount: 290,
    startDate: '2025-11-20',
    endDate: '2026-11-20',
    emergencyName: 'ម៉េង វណ្ណា',
    emergencyPhone: '016 443 219',
    emergencyRelation: 'ម្តាយ (Mother)',
    status: 'Expiring',
    hasUnpaidBalance: true
  },
  {
    id: 't-104',
    name: 'អ៊ុំ សារ៉ាត (Oum Sarath)',
    phone: '070 556 677',
    email: 'sarath.oum@gmail.com',
    gender: 'Male',
    address: 'រាជធានីភ្នំពេញ',
    propertyName: 'Whispering Pines Estate',
    roomNumber: 'A-301',
    floorNumber: 3,
    rentPrice: 270,
    depositAmount: 270,
    startDate: '2026-03-01',
    endDate: '2027-02-28',
    emergencyName: 'អ៊ុំ រតនា',
    emergencyPhone: '077 112 334',
    emergencyRelation: 'ប្អូនស្រី (Sister)',
    status: 'Active',
    hasUnpaidBalance: false
  },
  {
    id: 't-105',
    name: 'ចេង លីណា (Cheng Lina)',
    phone: '096 332 211',
    email: 'lina.cheng@hotmail.com',
    gender: 'Female',
    address: 'ខេត្តសៀមរាប',
    propertyName: 'Whispering Pines Estate',
    roomNumber: 'A-204',
    floorNumber: 2,
    rentPrice: 260,
    depositAmount: 100,
    startDate: '2026-11-15',
    endDate: '2027-11-14',
    emergencyName: 'ចេង បូរ៉ា',
    emergencyPhone: '096 112 998',
    emergencyRelation: 'បងប្អូនជីដូនមួយ (Cousin)',
    status: 'Pending',
    hasUnpaidBalance: false
  },
  {
    id: 't-106',
    name: 'វ៉ាន់ ធារ៉ា (Vann Theara)',
    phone: '011 223 344',
    email: 'theara.vann@gmail.com',
    gender: 'Male',
    address: 'ខេត្តកំពត',
    propertyName: 'Horizon Vista Estates',
    roomNumber: 'B-105',
    floorNumber: 1,
    rentPrice: 350,
    depositAmount: 350,
    startDate: '2025-05-01',
    endDate: '2026-05-01',
    emergencyName: 'វ៉ាន់ សុផាត',
    emergencyPhone: '012 888 777',
    emergencyRelation: 'បងប្រុស (Brother)',
    status: 'Expired',
    hasUnpaidBalance: false
  }
])

// Filter States
const searchQuery = ref('')
const selectedProperty = ref('All')
const selectedStatus = ref('All')
const viewMode = ref<'grid' | 'table'>('grid')

// Toast Notification
const toastMessage = ref('')
function showToast(msg: string) {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 3500)
}

// KPI Metrics Computed
const totalTenants = computed(() => tenants.value.length)
const activeCount = computed(() => tenants.value.filter(t => t.status === 'Active').length)
const expiringCount = computed(() => tenants.value.filter(t => t.status === 'Expiring').length)
const pendingCount = computed(() => tenants.value.filter(t => t.status === 'Pending').length)
const unpaidCount = computed(() => tenants.value.filter(t => t.hasUnpaidBalance).length)

// Filtered Tenants List
const filteredTenants = computed(() => {
  return tenants.value.filter(t => {
    const q = searchQuery.value.toLowerCase().trim()
    const matchesSearch = !q ||
      t.name.toLowerCase().includes(q) ||
      t.phone.includes(q) ||
      t.roomNumber.toLowerCase().includes(q)

    const matchesProperty = selectedProperty.value === 'All' || t.propertyName === selectedProperty.value
    const matchesStatus = selectedStatus.value === 'All' || t.status === selectedStatus.value

    return matchesSearch && matchesProperty && matchesStatus
  })
})

// Modal & Form State
const isTenantModalOpen = ref(false)
const selectedTenantForEdit = ref<TenantFormData | null>(null)

function openAddTenantModal() {
  selectedTenantForEdit.value = null
  isTenantModalOpen.value = true
}

function openEditTenantModal(tenant: TenantItem) {
  selectedTenantForEdit.value = {
    id: tenant.id,
    name: tenant.name,
    phone: tenant.phone,
    email: tenant.email,
    gender: tenant.gender,
    address: tenant.address,
    propertyName: tenant.propertyName,
    roomNumber: tenant.roomNumber,
    rentPrice: tenant.rentPrice,
    depositAmount: tenant.depositAmount,
    startDate: tenant.startDate,
    endDate: tenant.endDate,
    emergencyName: tenant.emergencyName,
    emergencyPhone: tenant.emergencyPhone,
    emergencyRelation: tenant.emergencyRelation,
    status: tenant.status
  }
  isTenantModalOpen.value = true
}

function handleSaveTenant(payload: { data: TenantFormData; isEdit: boolean }) {
  if (payload.isEdit && payload.data.id) {
    const editId = payload.data.id
    const index = tenants.value.findIndex(t => t.id === editId)
    const existing = tenants.value[index]
    if (index !== -1 && existing) {
      tenants.value[index] = {
        ...existing,
        ...payload.data,
        id: editId,
        floorNumber: existing.floorNumber ?? 1
      }
      showToast(`បានកែប្រែព័ត៌មានអ្នកជួល ${payload.data.name} ដោយជោគជ័យ!`)
    }
  } else {
    const newId = `t-${Date.now()}`
    tenants.value.unshift({
      ...payload.data,
      id: newId,
      floorNumber: 1,
      hasUnpaidBalance: false
    })
    showToast(`បានបន្ថែមអ្នកជួលថ្មី ${payload.data.name} ដោយជោគជ័យ!`)
  }
}

// Delete Confirmation
const isDeleteModalOpen = ref(false)
const tenantToDelete = ref<TenantItem | null>(null)

function confirmDeleteTenant(tenant: TenantItem) {
  tenantToDelete.value = tenant
  isDeleteModalOpen.value = true
}

function handleDeleteTenant() {
  if (tenantToDelete.value) {
    const name = tenantToDelete.value.name
    tenants.value = tenants.value.filter(t => t.id !== tenantToDelete.value?.id)
    isDeleteModalOpen.value = false
    tenantToDelete.value = null
    showToast(`បានលុបអ្នកជួល ${name} រួចរាល់!`)
  }
}

const { copy } = useCopy()

function copyPhone(phone: string) {
  copy(phone, {
    onSuccess: () => showToast(`បានចម្លងលេខទូរស័ព្ទ៖ ${phone}`)
  })
}

// Helper status badge config
function getStatusBadge(status: TenantItem['status']) {
  switch (status) {
    case 'Active':
      return { label: 'កំពុងជួល (Active)', variant: 'outlineSuccess' as const, dotClass: 'bg-emerald-500' }
    case 'Expiring':
      return { label: 'ជិតផុតកំណត់ (Expiring)', variant: 'outlineWarning' as const, dotClass: 'bg-amber-500' }
    case 'Pending':
      return { label: 'រង់ចាំចូល (Pending)', variant: 'outlineInfo' as const, dotClass: 'bg-sky-500' }
    case 'Expired':
    default:
      return { label: 'ផុតកំណត់ (Expired)', variant: 'outline' as const, dotClass: 'bg-slate-400' }
  }
}
</script>

<template>
  <div class="space-y-6 relative">
    <!-- Floating Toast Notification -->
    <transition enter-active-class="transform ease-out duration-300 transition"
      enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
      enter-to-class="translate-y-0 opacity-100 sm:translate-x-0" leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100" leave-to-class="opacity-0">
      <div v-if="toastMessage"
        class="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 text-white px-4 py-3 shadow-xl border border-slate-800 text-xs font-semibold">
        <CheckCircle2 class="h-4 w-4 text-emerald-400 shrink-0" />
        <span>{{ toastMessage }}</span>
      </div>
    </transition>

    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          អ្នកជួល (Tenants Management)
        </h1>
        <p class="text-xs sm:text-sm text-slate-500 mt-1">
          គ្រប់គ្រងប្រវត្តិរូបអ្នកជួល កិច្ចសន្យា បន្ទប់ស្នាក់នៅ និងទំនាក់ទំនង
        </p>
      </div>

      <div class="flex items-center gap-2.5">
        <Button type="button" variant="primary" size="sm" class="shrink-0" @click="openAddTenantModal">
          <Plus class="h-4 w-4" />
          <span>បន្ថែមអ្នកជួលថ្មី (Add Tenant)</span>
        </Button>
      </div>
    </div>

    <!-- KPI Metric Summary Bar -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      <!-- Total Tenants -->
      <div
        class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs flex items-center justify-between">
        <div>
          <p class="text-xs font-medium text-slate-500">អ្នកជួលសរុប (Total)</p>
          <p class="mt-1.5 text-xl sm:text-2xl font-black text-slate-900 leading-none">{{ totalTenants }}</p>
          <p class="mt-1 text-[11px] text-slate-400">គ្រប់អចលនទ្រព្យ</p>
        </div>
        <div
          class="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
          <Users class="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
      </div>

      <!-- Active Leases -->
      <div
        class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs flex items-center justify-between">
        <div>
          <p class="text-xs font-medium text-slate-500">កំពុងជួលសកម្ម (Active)</p>
          <p class="mt-1.5 text-xl sm:text-2xl font-black text-emerald-600 leading-none">{{ activeCount }}</p>
          <p class="mt-1 text-[11px] text-emerald-600/80 font-medium">កិច្ចសន្យាត្រឹមត្រូវ</p>
        </div>
        <div
          class="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
          <UserCheck class="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
      </div>

      <!-- Expiring Soon -->
      <div
        class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs flex items-center justify-between">
        <div>
          <p class="text-xs font-medium text-slate-500">ជិតផុតកំណត់ (&lt; 30 ថ្ងៃ)</p>
          <p class="mt-1.5 text-xl sm:text-2xl font-black text-amber-600 leading-none">{{ expiringCount }}</p>
          <p class="mt-1 text-[11px] text-amber-600/80 font-medium">ត្រូវការបន្តកិច្ចសន្យា</p>
        </div>
        <div
          class="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
          <Clock class="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
      </div>

      <!-- Unpaid / Overdue Balance -->
      <div
        class="rounded-2xl border border-slate-200/90 bg-white p-4 sm:p-5 shadow-2xs flex items-center justify-between">
        <div>
          <p class="text-xs font-medium text-slate-500">ជំពាក់ប្រាក់ (Unpaid)</p>
          <p class="mt-1.5 text-xl sm:text-2xl font-black text-rose-600 leading-none">{{ unpaidCount }}</p>
          <p class="mt-1 text-[11px] text-rose-600/80 font-medium">មានវិក្កយបត្រមិនទាន់បង់</p>
        </div>
        <div
          class="h-10 w-10 sm:h-12 sm:w-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
          <AlertCircle class="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
      </div>
    </div>

    <!-- Filter & Search Toolbar -->
    <div class="rounded-2xl border border-slate-200/90 bg-white p-3 sm:p-4 shadow-2xs">
      <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        <!-- Search Input -->
        <div class="relative flex-1">
          <Search class="absolute left-3 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
          <Input v-model="searchQuery" type="text" placeholder="ស្វែងរកតាមឈ្មោះ, លេខទូរស័ព្ទ, ឬលេខបន្ទប់ (A-101)..."
            class="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white h-9" />
        </div>

        <!-- Filter Selects & View Mode -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <!-- Property Filter -->
          <AppSelect v-model="selectedProperty" :options="[
            { label: 'គ្រប់អចលនទ្រព្យ (All)', value: 'All' },
            { label: 'Whispering Pines Estate', value: 'Whispering Pines Estate' },
            { label: 'Horizon Vista Estates', value: 'Horizon Vista Estates' }
          ]" size="sm" trigger-class="w-auto min-w-[170px]" />

          <!-- Status Filter -->
          <AppSelect v-model="selectedStatus" :options="[
            { label: 'គ្រប់ស្ថានភាព (All Status)', value: 'All' },
            { label: 'កំពុងជួលសកម្ម (Active)', value: 'Active' },
            { label: 'ជិតផុតកំណត់ (Expiring)', value: 'Expiring' },
            { label: 'រង់ចាំចូល (Pending)', value: 'Pending' },
            { label: 'ផុតកំណត់ (Expired)', value: 'Expired' }
          ]" size="sm" trigger-class="w-auto min-w-[160px]" />

          <!-- View Mode Toggle -->
          <div class="hidden sm:flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 gap-0.5 shrink-0">
            <Button type="button" variant="ghost" size="icon-xs"
              :class="viewMode === 'grid' ? 'bg-white text-slate-900 shadow-2xs hover:bg-white' : 'text-slate-400 hover:text-slate-700'"
              @click="viewMode = 'grid'" aria-label="Grid view">
              <Grid class="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="icon-xs"
              :class="viewMode === 'table' ? 'bg-white text-slate-900 shadow-2xs hover:bg-white' : 'text-slate-400 hover:text-slate-700'"
              @click="viewMode = 'table'" aria-label="Table view">
              <List class="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>

    <!-- ==================== VIEW 1: GRID CARDS VIEW ==================== -->
    <div v-if="viewMode === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      <div v-for="tenant in filteredTenants" :key="tenant.id"
        class="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs hover:border-slate-300 hover:shadow-xs transition-all flex flex-col justify-between">
        <div>
          <!-- Card Top Bar: Avatar, Name & Dropdown -->
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3">
              <AppAvatar size="md" :name="tenant.name" />
              <div>
                <h3 class="font-bold text-slate-900 text-sm sm:text-base leading-tight">
                  {{ tenant.name }}
                </h3>
                <p class="text-[11px] text-slate-400 mt-0.5">
                  <span>កូដអ្នកជួល៖ #{{ tenant.id }}</span>
                </p>
              </div>
            </div>

            <!-- Actions Dropdown -->
            <DropdownMenu>
              <DropdownMenuTrigger as-child>
                <Button variant="ghost" size="icon-xs" class="text-slate-400 hover:text-slate-700">
                  <MoreVertical class="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" class="w-48">
                <NuxtLink :to="`/tenants/${tenant.id}`">
                  <DropdownMenuItem class="cursor-pointer">
                    <ExternalLink class="h-3.5 w-3.5 mr-2 text-slate-500" />
                    <span>មើលប្រវត្តិរូបពេញលេញ</span>
                  </DropdownMenuItem>
                </NuxtLink>
                <DropdownMenuItem class="cursor-pointer" @click="openEditTenantModal(tenant)">
                  <Edit class="h-3.5 w-3.5 mr-2 text-slate-500" />
                  <span>កែប្រែព័ត៌មាន</span>
                </DropdownMenuItem>
                <DropdownMenuItem class="cursor-pointer" @click="copyPhone(tenant.phone)">
                  <Phone class="h-3.5 w-3.5 mr-2 text-slate-500" />
                  <span>ចម្លងលេខទូរស័ព្ទ</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem class="cursor-pointer text-rose-600 focus:text-rose-600"
                  @click="confirmDeleteTenant(tenant)">
                  <Trash2 class="h-3.5 w-3.5 mr-2 text-rose-500" />
                  <span>លុប ឬផ្អាកអ្នកជួល</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <!-- Status Badge & Unpaid warning -->
          <div class="flex items-center gap-2 mt-3.5 flex-wrap">
            <Badge :variant="getStatusBadge(tenant.status).variant" class="py-0.5">
              <span class="h-1.5 w-1.5 rounded-full mr-1.5" :class="getStatusBadge(tenant.status).dotClass" />
              <span>{{ getStatusBadge(tenant.status).label }}</span>
            </Badge>

            <span v-if="tenant.hasUnpaidBalance"
              class="inline-flex items-center gap-1 rounded-full bg-rose-50 border border-rose-200/80 px-2 py-0.5 text-[10px] font-semibold text-rose-700">
              <AlertCircle class="h-3 w-3 text-rose-500" />
              <span>ជំពាក់ប្រាក់</span>
            </span>
          </div>

          <!-- Middle Meta Information -->
          <div class="mt-4 space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
            <!-- Room & Property -->
            <div class="flex items-center gap-2">
              <DoorOpen class="h-4 w-4 text-emerald-600 shrink-0" />
              <span class="font-semibold text-slate-800">បន្ទប់ {{ tenant.roomNumber }}</span>
              <span class="text-slate-300">•</span>
              <span class="text-slate-500 truncate">{{ tenant.propertyName }}</span>
            </div>

            <!-- Phone & Telegram -->
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <Phone class="h-4 w-4 text-slate-400 shrink-0" />
                <a :href="`tel:${tenant.phone}`" class="text-slate-700 hover:text-emerald-600 font-medium transition">
                  {{ tenant.phone }}
                </a>
              </div>
              <TelegramButton :phone="tenant.phone" size="xs" />
            </div>

            <!-- Lease Duration -->
            <div class="flex items-center gap-2 text-slate-500">
              <Calendar class="h-4 w-4 text-slate-400 shrink-0" />
              <span>កិច្ចសន្យា៖ {{ tenant.startDate }} ដល់ {{ tenant.endDate }}</span>
            </div>

            <!-- Emergency Contact -->
            <div v-if="tenant.emergencyName" class="flex items-center gap-2 text-[11px] text-slate-400">
              <ShieldAlert class="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span>សមាជិក៖ {{ tenant.emergencyName }} ({{ tenant.emergencyRelation }}) - {{ tenant.emergencyPhone
              }}</span>
            </div>
          </div>
        </div>

        <!-- Card Footer: Rent Price & Profile Link -->
        <div class="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
          <div>
            <p class="text-[10px] uppercase font-bold tracking-wider text-slate-400">ថ្លៃជួលប្រចាំខែ</p>
            <p class="text-base font-extrabold text-slate-900 mt-0.5">
              ${{ tenant.rentPrice }}.00 <span class="text-xs font-normal text-slate-400">/ខែ</span>
            </p>
          </div>

          <NuxtLink :to="`/tenants/${tenant.id}`">
            <Button variant="outline" size="xs"
              class="gap-1.5 font-semibold text-slate-700 hover:text-emerald-700 hover:border-emerald-300">
              <span>ប្រវត្តិរូប</span>
              <ArrowRight class="h-3 w-3" />
            </Button>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- ==================== VIEW 2: TABLE VIEW ==================== -->
    <div v-else class="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-2xs">
      <Table>
        <TableHeader>
          <TableRow class="bg-slate-50/80 hover:bg-slate-50/80">
            <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5 pl-4 sm:pl-6">
              អ្នកជួល (Tenant)
            </TableHead>
            <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
              ទំនាក់ទំនង (Contact)
            </TableHead>
            <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
              បន្ទប់ជួល (Room & Property)
            </TableHead>
            <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
              ថ្លៃជួល (Rent / Deposit)
            </TableHead>
            <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
              កិច្ចសន្យា (Lease End)
            </TableHead>
            <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5">
              ស្ថានភាព (Status)
            </TableHead>
            <TableHead class="text-xs font-bold text-slate-600 uppercase tracking-wider py-3.5 pr-4 sm:pr-6 text-right">
              សកម្មភាព
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <TableRow v-for="tenant in filteredTenants" :key="tenant.id" class="hover:bg-slate-50/70 transition-colors">
            <!-- Tenant Name & ID -->
            <TableCell class="py-3 pl-4 sm:pl-6">
              <div class="flex items-center gap-3">
                <AppAvatar size="sm" :name="tenant.name" />
                <div>
                  <NuxtLink :to="`/tenants/${tenant.id}`"
                    class="font-bold text-slate-900 hover:text-emerald-700 transition text-sm">
                    {{ tenant.name }}
                  </NuxtLink>
                  <p class="text-[11px] text-slate-400 mt-0.5">#{{ tenant.id }}</p>
                </div>
              </div>
            </TableCell>

            <!-- Contact -->
            <TableCell class="py-3 text-xs">
              <div class="flex items-center gap-2">
                <a :href="`tel:${tenant.phone}`" class="font-medium text-slate-800 hover:text-emerald-600 block">
                  {{ tenant.phone }}
                </a>
                <TelegramButton :phone="tenant.phone" size="xs" />
              </div>
            </TableCell>

            <!-- Room & Property -->
            <TableCell class="py-3 text-xs">
              <span
                class="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60 mr-1.5">
                {{ tenant.roomNumber }}
              </span>
              <span class="text-slate-600">{{ tenant.propertyName }}</span>
            </TableCell>

            <!-- Rent & Deposit -->
            <TableCell class="py-3 text-xs">
              <span class="font-extrabold text-slate-900">${{ tenant.rentPrice }}.00</span>
              <span class="text-slate-400 text-[11px] block">កក់ ${{ tenant.depositAmount }}</span>
            </TableCell>

            <!-- Lease Period -->
            <TableCell class="py-3 text-xs text-slate-600">
              <span>{{ tenant.endDate }}</span>
              <span v-if="tenant.status === 'Expiring'" class="text-[10px] text-amber-600 font-semibold block">
                ជិតផុតកំណត់
              </span>
            </TableCell>

            <!-- Status Badge -->
            <TableCell class="py-3">
              <Badge :variant="getStatusBadge(tenant.status).variant">
                <span class="h-1.5 w-1.5 rounded-full mr-1" :class="getStatusBadge(tenant.status).dotClass" />
                <span>{{ getStatusBadge(tenant.status).label }}</span>
              </Badge>
            </TableCell>

            <!-- Actions -->
            <TableCell class="py-3 pr-4 sm:pr-6 text-right">
              <div class="flex items-center justify-end gap-1.5">
                <NuxtLink :to="`/tenants/${tenant.id}`">
                  <Button variant="ghost" size="icon-xs" title="មើលប្រវត្តិរូប">
                    <ExternalLink class="h-4 w-4 text-slate-500" />
                  </Button>
                </NuxtLink>
                <Button variant="ghost" size="icon-xs" title="កែប្រែ" @click="openEditTenantModal(tenant)">
                  <Edit class="h-4 w-4 text-slate-500" />
                </Button>
                <Button variant="ghost" size="icon-xs" title="លុប" class="text-rose-500 hover:text-rose-700"
                  @click="confirmDeleteTenant(tenant)">
                  <Trash2 class="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>

          <!-- Empty State -->
          <TableEmpty v-if="filteredTenants.length === 0" :colspan="7">
            <div class="py-12 text-center space-y-2">
              <div class="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                <Users class="h-6 w-6" />
              </div>
              <h4 class="text-sm font-semibold text-slate-800">មិនមានទិន្នន័យអ្នកជួលឡើយ</h4>
              <p class="text-xs text-slate-400 max-w-sm mx-auto">
                មិនមានអ្នកជួលដែលត្រូវនឹងលក្ខខណ្ឌស្វែងរករបស់អ្នកទេ។ សូមសាកល្បងផ្លាស់ប្តូរពាក្យគន្លឹះ ឬបន្ថែមអ្នកជួលថ្មី។
              </p>
              <div class="pt-2">
                <Button variant="outline" size="sm"
                  @click="searchQuery = ''; selectedStatus = 'All'; selectedProperty = 'All'">
                  សម្អាតការស្វែងរក (Clear Filters)
                </Button>
              </div>
            </div>
          </TableEmpty>
        </TableBody>
      </Table>
    </div>

    <!-- ==================== MODALS ==================== -->
    <!-- Add / Edit Tenant Dialog -->
    <TenantDialog v-model:open="isTenantModalOpen" :tenant="selectedTenantForEdit" @save="handleSaveTenant" />

    <!-- Delete Confirmation Dialog -->
    <Dialog v-model:open="isDeleteModalOpen">
      <DialogContent class="max-w-md p-6">
        <DialogHeader>
          <div
            class="h-12 w-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mb-2 mx-auto sm:mx-0">
            <Trash2 class="h-6 w-6" />
          </div>
          <DialogTitle class="text-lg font-bold text-slate-900">
            បញ្ជាក់ការលុបអ្នកជួល
          </DialogTitle>
          <DialogDescription class="text-xs text-slate-500 pt-1">
            តើអ្នកពិតជាចង់លុប ឬផ្អាកអ្នកជួល <strong class="text-slate-800 font-semibold">{{ tenantToDelete?.name
            }}</strong> ចេញពីប្រព័ន្ធមែនទេ? សកម្មភាពនេះមិនអាចត្រឡប់ថយក្រោយបានឡើយ។
          </DialogDescription>
        </DialogHeader>

        <DialogFooter class="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <Button type="button" variant="outline" size="sm" @click="isDeleteModalOpen = false">
            បោះបង់ (Cancel)
          </Button>
          <Button type="button" variant="destructive" size="sm" @click="handleDeleteTenant">
            លុបចេញ (Delete)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
