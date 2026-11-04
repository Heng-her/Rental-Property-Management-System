<script setup lang="ts">
import {
  Building2,
  ArrowLeft,
  Plus,
  Search,
  DoorOpen,
  MapPin,
  Users,
  Grid,
  List,
  ChevronRight,
  Edit,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Droplets,
  Layers,
} from '@lucide/vue'
import AppSelect from '~/components/ui/AppSelect.vue'
import AppTabs, { type TabItem } from '~/components/ui/AppTabs.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import Button from '~/components/ui/button/Button.vue'
import Input from '~/components/ui/input/Input.vue'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableEmpty
} from '~/components/ui/table'
import RoomDialog, { type RoomFormData } from '~/components/properties/RoomDialog.vue'
import DeleteConfirmDialog from '~/components/properties/DeleteConfirmDialog.vue'
import PropertyEditDialog, { type PropertyEditFormData } from '~/components/properties/PropertyEditDialog.vue'

definePageMeta({
  layout: 'admin'
})

const route = useRoute()
const router = useRouter()
const propertyId = computed(() => (route.params.id as string) || 'prop-01')

useHead({
  title: `Property Hub #${propertyId.value} - SmartRent`
})

// Current Property Mock Data
const property = ref({
  id: propertyId.value,
  name: 'អាផាតមិន សាន់រ៉ាយស៍ (Sunrise Luxury Apartment)',
  nameEn: 'Sunrise Luxury Apartment',
  typeLabelKh: 'អាផាតមិនជួល',
  address: 'ផ្លូវ 315, សង្កាត់បឹងកក់ ២, ខណ្ឌទួលគោក, រាជធានីភ្នំពេញ',
  ownerName: 'លោក សុខ ជា (Sok Chea)',
  ownerPhone: '012 888 999',
  totalUnits: 24,
  floorsCount: 4,
  monthlyRevenue: 6800,
  waterRatePerUnit: 0.60,
  electricityRatePerUnit: 0.25,
  masterWaterMeter: 'WM-TK-315-MAIN (1,450 m³)',
  masterElectricMeter: 'EM-TK-315-MAIN (28,900 kWh)'
})

// Toast Feedback Notification
const toastMessage = ref<string | null>(null)
function showToast(message: string) {
  toastMessage.value = message
  setTimeout(() => {
    toastMessage.value = null
  }, 3000)
}

// Active Tab State
const activeTab = ref<'rooms' | 'floors' | 'meters' | 'details'>('rooms')

// Rooms Data for this Property
interface RoomItem {
  id: string
  roomNumber: string
  floor: number
  type: string
  areaM2: number
  price: number
  status: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance'
  statusLabelKh: string
  tenantName?: string
  tenantPhone?: string
  contractEndDate?: string
  electricityReading: number
  waterReading: number
}

const rooms = ref<RoomItem[]>([
  {
    id: 'room-101',
    roomNumber: 'A-101',
    floor: 1,
    type: 'Studio',
    areaM2: 32,
    price: 250,
    status: 'Occupied',
    statusLabelKh: 'ជួលរួច',
    tenantName: 'ចាន់ សុខា (Chan Sokha)',
    tenantPhone: '098 765 432',
    contractEndDate: '31/12/2026',
    electricityReading: 1240,
    waterReading: 310
  },
  {
    id: 'room-102',
    roomNumber: 'A-102',
    floor: 1,
    type: '1 Bedroom',
    areaM2: 45,
    price: 320,
    status: 'Occupied',
    statusLabelKh: 'ជួលរួច',
    tenantName: 'គង់ វណ្ណៈ (Kong Vannak)',
    tenantPhone: '017 112 233',
    contractEndDate: '15/08/2026',
    electricityReading: 890,
    waterReading: 245
  },
  {
    id: 'room-103',
    roomNumber: 'A-103',
    floor: 1,
    type: 'Studio',
    areaM2: 32,
    price: 250,
    status: 'Available',
    statusLabelKh: 'ទំនេរ',
    electricityReading: 540,
    waterReading: 180
  },
  {
    id: 'room-104',
    roomNumber: 'A-104',
    floor: 1,
    type: '1 Bedroom',
    areaM2: 45,
    price: 320,
    status: 'Maintenance',
    statusLabelKh: 'កំពុងជួសជុល',
    electricityReading: 720,
    waterReading: 195
  },
  {
    id: 'room-201',
    roomNumber: 'A-201',
    floor: 2,
    type: 'Studio',
    areaM2: 32,
    price: 260,
    status: 'Occupied',
    statusLabelKh: 'ជួលរួច',
    tenantName: 'សេង ពិសិដ្ឋ (Seng Piseth)',
    tenantPhone: '085 445 566',
    contractEndDate: '30/11/2026',
    electricityReading: 1530,
    waterReading: 420
  },
  {
    id: 'room-202',
    roomNumber: 'A-202',
    floor: 2,
    type: '2 Bedrooms',
    areaM2: 65,
    price: 450,
    status: 'Occupied',
    statusLabelKh: 'ជួលរួច',
    tenantName: 'ម៉ៅ វល័ក្ខ (Mao Vorleak)',
    tenantPhone: '010 998 877',
    contractEndDate: '28/02/2027',
    electricityReading: 2100,
    waterReading: 510
  },
  {
    id: 'room-203',
    roomNumber: 'A-203',
    floor: 2,
    type: '1 Bedroom',
    areaM2: 45,
    price: 330,
    status: 'Available',
    statusLabelKh: 'ទំនេរ',
    electricityReading: 410,
    waterReading: 115
  },
  {
    id: 'room-204',
    roomNumber: 'A-204',
    floor: 2,
    type: 'Studio',
    areaM2: 32,
    price: 260,
    status: 'Reserved',
    statusLabelKh: 'កក់ទុក',
    tenantName: 'លីណា (កក់ប្រាក់ $100)',
    tenantPhone: '096 332 211',
    contractEndDate: 'ចូលនៅ 15/11/2026',
    electricityReading: 320,
    waterReading: 80
  },
  {
    id: 'room-301',
    roomNumber: 'A-301',
    floor: 3,
    type: 'Studio',
    areaM2: 32,
    price: 270,
    status: 'Occupied',
    statusLabelKh: 'ជួលរួច',
    tenantName: 'អ៊ុំ សារ៉ាត (Oum Sarath)',
    tenantPhone: '070 556 677',
    contractEndDate: '15/10/2026',
    electricityReading: 1110,
    waterReading: 290
  },
  {
    id: 'room-302',
    roomNumber: 'A-302',
    floor: 3,
    type: '1 Bedroom',
    areaM2: 45,
    price: 340,
    status: 'Occupied',
    statusLabelKh: 'ជួលរួច',
    tenantName: 'ហេង ធីតា (Heng Thida)',
    tenantPhone: '012 345 678',
    contractEndDate: '30/09/2026',
    electricityReading: 980,
    waterReading: 260
  },
  {
    id: 'room-303',
    roomNumber: 'A-303',
    floor: 3,
    type: '2 Bedrooms',
    areaM2: 65,
    price: 460,
    status: 'Available',
    statusLabelKh: 'ទំនេរ',
    electricityReading: 610,
    waterReading: 140
  },
  {
    id: 'room-401',
    roomNumber: 'A-401',
    floor: 4,
    type: 'Penthouse / VIP',
    areaM2: 85,
    price: 600,
    status: 'Occupied',
    statusLabelKh: 'ជួលរួច',
    tenantName: 'លោក John Miller',
    tenantPhone: '081 223 344',
    contractEndDate: '31/01/2027',
    electricityReading: 2450,
    waterReading: 680
  }
])

// Filter states for rooms
const roomSearch = ref('')
const selectedFloor = ref<string | number>('All')
const selectedStatus = ref<'All' | 'Available' | 'Occupied' | 'Reserved' | 'Maintenance'>('All')
const roomViewMode = ref<'grid' | 'table'>('grid')

// Filtered rooms computed
const filteredRooms = computed(() => {
  return rooms.value.filter(room => {
    const matchesSearch = room.roomNumber.toLowerCase().includes(roomSearch.value.toLowerCase()) ||
      (room.tenantName && room.tenantName.toLowerCase().includes(roomSearch.value.toLowerCase()))
    const matchesFloor = selectedFloor.value === 'All' || String(room.floor) === String(selectedFloor.value)
    const matchesStatus = selectedStatus.value === 'All' || room.status === selectedStatus.value
    return matchesSearch && matchesFloor && matchesStatus
  })
})

// Counts
const occupiedCount = computed(() => rooms.value.filter(r => r.status === 'Occupied').length)
const availableCount = computed(() => rooms.value.filter(r => r.status === 'Available').length)
const reservedCount = computed(() => rooms.value.filter(r => r.status === 'Reserved').length)
const maintenanceCount = computed(() => rooms.value.filter(r => r.status === 'Maintenance').length)

// Navigation Tabs Configuration
const propertyTabs = computed<TabItem[]>(() => [
  {
    value: 'rooms',
    label: 'បន្ទប់ទាំងអស់ (Rooms & Units)',
    icon: DoorOpen,
    badge: rooms.value.length
  },
  {
    value: 'floors',
    label: 'ជាន់ និងប្លង់អគារ (Floors)',
    icon: Layers,
    badge: property.value.floorsCount
  },
  {
    value: 'meters',
    label: 'កុងទ័រមេទឹកភ្លើង (Master Meters)',
    icon: Zap
  },
  {
    value: 'details',
    label: 'ព័ត៌មានទូទៅ (Property Details)',
    icon: Building2
  }
])

// ==================== PROPERTY UPDATE & DELETE ====================
const isEditPropertyModalOpen = ref(false)

function openEditPropertyModal() {
  isEditPropertyModalOpen.value = true
}

function handleUpdateProperty(data: PropertyEditFormData) {
  property.value.name = data.name
  property.value.address = data.address
  property.value.ownerName = data.ownerName
  property.value.ownerPhone = data.ownerPhone
  if (data.floorsCount) {
    property.value.floorsCount = Number(data.floorsCount)
  }
  isEditPropertyModalOpen.value = false
  showToast('បានកែប្រែព័ត៌មានអចលនទ្រព្យជោគជ័យ!')
}

const isDeletePropertyModalOpen = ref(false)
function handleConfirmDeleteProperty() {
  isDeletePropertyModalOpen.value = false
  showToast('បានលុបអចលនទ្រព្យជោគជ័យ!')
  setTimeout(() => {
    router.push('/properties')
  }, 500)
}

// ==================== ROOM CREATE & UPDATE (REUSABLE ROOM DIALOG) ====================
const isRoomDialogOpen = ref(false)
const selectedRoom = ref<RoomFormData | null>(null)

function openAddRoomModal() {
  selectedRoom.value = null
  isRoomDialogOpen.value = true
}

function openEditRoomModal(room: RoomItem) {
  selectedRoom.value = {
    id: room.id,
    roomNumber: room.roomNumber,
    floor: room.floor,
    type: room.type,
    areaM2: room.areaM2,
    price: room.price,
    status: room.status
  }
  isRoomDialogOpen.value = true
}

function handleSaveRoom(payload: { data: RoomFormData; isEdit: boolean }) {
  const { data, isEdit } = payload

  if (isEdit && data.id) {
    const index = rooms.value.findIndex(r => r.id === data.id)
    if (index !== -1) {
      const updated = rooms.value[index]
      if (updated) {
        updated.roomNumber = data.roomNumber.toUpperCase()
        updated.floor = Number(data.floor)
        updated.type = data.type
        updated.areaM2 = Number(data.areaM2)
        updated.price = Number(data.price)
        if (data.status) {
          updated.status = data.status
          updated.statusLabelKh = data.status === 'Available' ? 'ទំនេរ' :
            data.status === 'Occupied' ? 'ជួលរួច' :
              data.status === 'Reserved' ? 'កក់ទុក' : 'កំពុងជួសជុល'
        }
      }
      showToast('បានធ្វើបច្ចុប្បន្នភាពបន្ទប់ជោគជ័យ!')
    }
  } else {
    rooms.value.push({
      id: `room-${Date.now().toString().slice(-4)}`,
      roomNumber: data.roomNumber.toUpperCase(),
      floor: Number(data.floor),
      type: data.type,
      areaM2: Number(data.areaM2) || 30,
      price: Number(data.price) || 200,
      status: data.status || 'Available',
      statusLabelKh: data.status === 'Occupied' ? 'ជួលរួច' :
        data.status === 'Reserved' ? 'កក់ទុក' :
          data.status === 'Maintenance' ? 'កំពុងជួសជុល' : 'ទំនេរ',
      electricityReading: 0,
      waterReading: 0
    })
    showToast('បានបន្ថែមបន្ទប់ថ្មីជោគជ័យ!')
  }

  isRoomDialogOpen.value = false
}

// Delete Room
const isDeleteRoomModalOpen = ref(false)
const roomToDelete = ref<RoomItem | null>(null)

function openDeleteRoomModal(room: RoomItem) {
  roomToDelete.value = room
  isDeleteRoomModalOpen.value = true
}

function handleConfirmDeleteRoom() {
  if (!roomToDelete.value) return
  const id = roomToDelete.value.id
  rooms.value = rooms.value.filter(r => r.id !== id)
  isDeleteRoomModalOpen.value = false
  roomToDelete.value = null
  showToast('បានលុបបន្ទប់ជោគជ័យ!')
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

    <!-- Top Navigation & Breadcrumb -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="flex items-center gap-2">
        <NuxtLink to="/properties?view=list"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-emerald-700 transition rounded-lg hover:bg-slate-100 px-2 py-1">
          <ArrowLeft class="h-4 w-4" />
          <span>Properties ទាំងអស់</span>
        </NuxtLink>
        <span class="text-slate-300">/</span>
        <span class="text-xs font-bold text-slate-800">{{ property.nameEn }}</span>
      </div>

      <!-- Quick Header Action Buttons -->
      <div class="flex items-center gap-2">
        <!-- Edit Property -->
        <Button type="button" variant="outline" size="sm" @click="openEditPropertyModal">
          <Edit class="h-3.5 w-3.5 text-slate-500" />
          <span>Edit</span>
        </Button>

        <!-- Delete Property -->
        <Button type="button" variant="outline" size="sm"
          class="text-rose-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200"
          @click="isDeletePropertyModalOpen = true">
          <Trash2 class="h-3.5 w-3.5 text-rose-500" />
          <span>Delete</span>
        </Button>

        <!-- Add Room -->
        <Button type="button" variant="primary" size="sm" @click="openAddRoomModal">
          <Plus class="h-4 w-4" />
          <span>បន្ថែមបន្ទប់ថ្មី (Add Room)</span>
        </Button>
      </div>
    </div>

    <!-- Hero / Property Overview Card -->
    <div class="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <!-- Property Info Left -->
        <div class="space-y-2">
          <div class="flex flex-wrap items-center gap-2">
            <span
              class="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
              {{ property.typeLabelKh }}
            </span>
            <span class="text-xs text-slate-400 font-mono">ID: {{ property.id }}</span>
          </div>

          <h1 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            {{ property.name }}
          </h1>

          <div class="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-500">
            <div class="flex items-center gap-1">
              <MapPin class="h-3.5 w-3.5 text-slate-400" />
              <span>{{ property.address }}</span>
            </div>
            <div class="flex items-center gap-1">
              <Users class="h-3.5 w-3.5 text-slate-400" />
              <span>ម្ចាស់៖ {{ property.ownerName }} ({{ property.ownerPhone }})</span>
            </div>
          </div>
        </div>

        <!-- KPI Mini Stats Right -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 shrink-0">
          <div class="rounded-xl border border-slate-100 bg-slate-50 p-2.5 text-center min-w-24">
            <div class="text-[10px] font-medium text-slate-500 uppercase">បន្ទប់សរុប</div>
            <div class="text-lg font-bold text-slate-900">{{ rooms.length }}</div>
          </div>
          <div class="rounded-xl border border-sky-100 bg-sky-50/60 p-2.5 text-center min-w-24">
            <div class="text-[10px] font-semibold text-sky-700 uppercase">ជួលរួច</div>
            <div class="text-lg font-bold text-sky-700">{{ occupiedCount }}</div>
          </div>
          <div class="rounded-xl border border-emerald-100 bg-emerald-50/60 p-2.5 text-center min-w-24">
            <div class="text-[10px] font-semibold text-emerald-700 uppercase">ទំនេរ</div>
            <div class="text-lg font-bold text-emerald-700">{{ availableCount }}</div>
          </div>
          <div class="rounded-xl border border-amber-100 bg-amber-50/60 p-2.5 text-center min-w-24">
            <div class="text-[10px] font-semibold text-amber-700 uppercase">កក់ / ជួសជុល</div>
            <div class="text-lg font-bold text-amber-700">{{ reservedCount + maintenanceCount }}</div>
          </div>
        </div>
      </div>

      <!-- Navigation Tabs Bar -->
      <div class="mt-6 border-t border-slate-100 pt-4">
        <AppTabs v-model="activeTab" :items="propertyTabs" />
      </div>
    </div>

    <!-- TAB 1: ROOMS & UNITS MANAGEMENT -->
    <div v-if="activeTab === 'rooms'" class="space-y-4">
      <!-- Filter Toolbar -->
      <div class="rounded-2xl border border-slate-200/80 bg-white p-3 sm:p-4 shadow-2xs">
        <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <!-- Room Search -->
          <div class="relative flex-1">
            <Search class="absolute left-3 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
            <Input v-model="roomSearch" type="text" placeholder="ស្វែងរកតាមលេខបន្ទប់ (A-101) ឬឈ្មោះអ្នកជួល..."
              class="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-xs text-slate-800 placeholder-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white h-9" />
          </div>

          <!-- Floor Filter & Status Filter -->
          <div class="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            <AppSelect v-model="selectedFloor" :options="[
              { label: 'គ្រប់ជាន់ (All Floors)', value: 'All' },
              { label: 'ជាន់ទី ១', value: '1' },
              { label: 'ជាន់ទី ២', value: '2' },
              { label: 'ជាន់ទី ៣', value: '3' },
              { label: 'ជាន់ទី ៤', value: '4' }
            ]" size="sm" trigger-class="w-auto min-w-[145px]" />

            <div class="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs gap-0.5">
              <Button v-for="st in [
                { id: 'All', label: 'ទាំងអស់' },
                { id: 'Available', label: 'ទំនេរ' },
                { id: 'Occupied', label: 'ជួលរួច' },
                { id: 'Maintenance', label: 'ជួសជុល' }
              ]" :key="st.id" type="button" variant="ghost" size="xs" :class="[
                'h-7 px-2.5 rounded-lg text-xs transition shrink-0',
                selectedStatus === st.id
                  ? 'bg-white text-emerald-700 shadow-2xs font-semibold hover:bg-white hover:text-emerald-700'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-transparent'
              ]" @click="selectedStatus = st.id as any">
                {{ st.label }}
              </Button>
            </div>

            <div class="hidden sm:flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 gap-0.5">
              <Button type="button" variant="ghost" size="icon-xs"
                :class="roomViewMode === 'grid' ? 'bg-white text-slate-900 shadow-2xs hover:bg-white' : 'text-slate-400 hover:text-slate-700'"
                @click="roomViewMode = 'grid'" aria-label="Grid view">
                <Grid class="h-4 w-4" />
              </Button>
              <Button type="button" variant="ghost" size="icon-xs"
                :class="roomViewMode === 'table' ? 'bg-white text-slate-900 shadow-2xs hover:bg-white' : 'text-slate-400 hover:text-slate-700'"
                @click="roomViewMode = 'table'" aria-label="Table view">
                <List class="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <!-- Rooms Grid Cards View -->
      <div v-if="roomViewMode === 'grid'" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div v-for="room in filteredRooms" :key="room.id"
          class="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 hover:shadow-sm hover:border-emerald-500/30 transition-all duration-200">
          <!-- Card Header: Room Number, Floor, Status -->
          <div class="flex items-start justify-between">
            <div>
              <div class="flex items-center gap-2">
                <span class="text-base font-bold text-slate-900">{{ room.roomNumber }}</span>
                <span class="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold text-slate-600">
                  ជាន់ទី {{ room.floor }}
                </span>
              </div>
              <div class="text-[11px] text-slate-400 mt-0.5">
                {{ room.type }} • {{ room.areaM2 }}m²
              </div>
            </div>

            <!-- Status Badge using Reusable Badge -->
            <Badge
              :variant="room.status === 'Available' ? 'outlineSuccess' : room.status === 'Occupied' ? 'outlineInfo' : room.status === 'Reserved' ? 'outlineWarning' : 'outlineDestructive'"
              class="gap-1 text-[10px] py-0 px-2 font-semibold">
              <span :class="[
                'h-1.5 w-1.5 rounded-full',
                room.status === 'Available' ? 'bg-emerald-500' :
                  room.status === 'Occupied' ? 'bg-sky-500' :
                    room.status === 'Reserved' ? 'bg-amber-500' : 'bg-rose-500'
              ]" />
              {{ room.statusLabelKh }}
            </Badge>
          </div>

          <!-- Price & Rental Status -->
          <div class="my-3 py-2 px-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
            <span class="text-xs text-slate-500">តម្លៃជួល/ខែ</span>
            <span class="text-sm font-bold text-slate-900">${{ room.price }}</span>
          </div>

          <!-- Occupant / Tenant Details -->
          <div class="flex-1 space-y-2 text-xs">
            <div v-if="room.tenantName" class="rounded-xl border border-slate-100 p-2.5 bg-white space-y-1">
              <div class="flex items-center gap-1.5 font-semibold text-slate-800">
                <Users class="h-3.5 w-3.5 text-slate-400" />
                <span class="truncate">{{ room.tenantName }}</span>
              </div>
              <div class="flex items-center justify-between text-[11px] text-slate-500">
                <span>{{ room.tenantPhone }}</span>
                <span class="text-[10px] text-slate-400">ផុតកំណត់: {{ room.contractEndDate }}</span>
              </div>
            </div>

            <div v-else
              class="rounded-xl border border-dashed border-slate-200 p-2.5 text-center text-[11px] text-slate-400">
              គ្មានអ្នកជួលបច្ចុប្បន្ន (រួចរាល់សម្រាប់ជួល)
            </div>

            <!-- Mini Utility Readings -->
            <div class="grid grid-cols-2 gap-1.5 text-[10px] text-slate-600 pt-1">
              <div class="flex items-center gap-1 bg-amber-50/50 rounded-lg p-1.5 border border-amber-100/50">
                <Zap class="h-3 w-3 text-amber-500 shrink-0" />
                <span class="truncate">{{ room.electricityReading }} kWh</span>
              </div>
              <div class="flex items-center gap-1 bg-sky-50/50 rounded-lg p-1.5 border border-sky-100/50">
                <Droplets class="h-3 w-3 text-sky-500 shrink-0" />
                <span class="truncate">{{ room.waterReading }} m³</span>
              </div>
            </div>
          </div>

          <!-- Card Actions: Edit, Delete, View Detail -->
          <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-1">
              <Button type="button" variant="ghost" size="icon-xs"
                class="text-slate-400 hover:text-emerald-600 hover:bg-slate-100" title="Edit Room"
                @click="openEditRoomModal(room)">
                <Edit class="h-3.5 w-3.5" />
              </Button>
              <Button type="button" variant="ghost" size="icon-xs"
                class="text-slate-400 hover:text-rose-600 hover:bg-slate-100" title="Delete Room"
                @click="openDeleteRoomModal(room)">
                <Trash2 class="h-3.5 w-3.5" />
              </Button>
            </div>

            <NuxtLink :to="`/properties/${property.id}/${room.id}`"
              class="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition shadow-2xs">
              <span>មើលលម្អិត</span>
              <ChevronRight class="h-3 w-3" />
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Rooms Table View using Reusable Table Component -->
      <div v-else class="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
        <div class="overflow-x-auto">
          <Table>
            <TableHeader class="bg-slate-50/70">
              <TableRow class="border-b border-slate-200">
                <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">លេខបន្ទប់</TableHead>
                <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">ជាន់</TableHead>
                <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">ប្រភេទ &amp; ទំហំ
                </TableHead>
                <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">ស្ថានភាព</TableHead>
                <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">អ្នកជួលបច្ចុប្បន្ន
                </TableHead>
                <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">តម្លៃជួល</TableHead>
                <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">កុងទ័រ (ភ្លើង/ទឹក)
                </TableHead>
                <TableHead class="text-right text-[11px] font-medium uppercase tracking-wider text-slate-500">សកម្មភាព
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="room in filteredRooms" :key="room.id" class="hover:bg-slate-50/80 transition">
                <TableCell class="font-bold text-slate-900">
                  <NuxtLink :to="`/properties/${property.id}/${room.id}`" class="hover:text-emerald-600">
                    {{ room.roomNumber }}
                  </NuxtLink>
                </TableCell>
                <TableCell class="text-slate-600">ជាន់ទី {{ room.floor }}</TableCell>
                <TableCell class="text-slate-600">{{ room.type }} ({{ room.areaM2 }}m²)</TableCell>
                <TableCell>
                  <Badge
                    :variant="room.status === 'Available' ? 'outlineSuccess' : room.status === 'Occupied' ? 'outlineInfo' : room.status === 'Reserved' ? 'outlineWarning' : 'outlineDestructive'"
                    class="font-semibold text-[10px] py-0 px-2">
                    {{ room.statusLabelKh }}
                  </Badge>
                </TableCell>
                <TableCell class="text-slate-800">
                  {{ room.tenantName || '—' }}
                </TableCell>
                <TableCell class="font-bold text-slate-900">${{ room.price }}/ខែ</TableCell>
                <TableCell class="text-slate-500 text-[11px]">
                  ⚡ {{ room.electricityReading }} / 💧 {{ room.waterReading }}
                </TableCell>
                <TableCell class="text-right">
                  <div class="flex items-center justify-end gap-1.5">
                    <Button type="button" variant="ghost" size="icon-xs"
                      class="text-slate-400 hover:text-emerald-600 hover:bg-slate-100" title="Edit Room"
                      @click="openEditRoomModal(room)">
                      <Edit class="h-3.5 w-3.5" />
                    </Button>
                    <Button type="button" variant="ghost" size="icon-xs"
                      class="text-slate-400 hover:text-rose-600 hover:bg-slate-100" title="Delete Room"
                      @click="openDeleteRoomModal(room)">
                      <Trash2 class="h-3.5 w-3.5" />
                    </Button>
                    <NuxtLink :to="`/properties/${property.id}/${room.id}`"
                      class="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition">
                      លម្អិត
                    </NuxtLink>
                  </div>
                </TableCell>
              </TableRow>
              <TableEmpty v-if="filteredRooms.length === 0" :colspan="8">
                គ្មានទិន្នន័យបន្ទប់ស្របតាមការស្វែងរកឡើយ
              </TableEmpty>
            </TableBody>
          </Table>
        </div>
      </div>
    </div>

    <!-- TAB 2: FLOORS & LAYOUT -->
    <div v-else-if="activeTab === 'floors'" class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div v-for="floorNum in property.floorsCount" :key="floorNum"
          class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
          <div class="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 class="font-bold text-slate-900 text-sm">ជាន់ទី {{ floorNum }} (Floor {{ floorNum }})</h3>
            <span class="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
              {{rooms.filter(r => r.floor === floorNum).length}} បន្ទប់
            </span>
          </div>

          <div class="mt-4 space-y-2">
            <div v-for="room in rooms.filter(r => r.floor === floorNum)" :key="room.id"
              class="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100 text-xs">
              <div class="flex items-center gap-2">
                <span class="font-bold text-slate-800">{{ room.roomNumber }}</span>
                <span class="text-[10px] text-slate-400">({{ room.type }})</span>
              </div>
              <span :class="[
                'text-[10px] font-semibold px-1.5 py-0.5 rounded',
                room.status === 'Available' ? 'bg-emerald-100 text-emerald-800' :
                  room.status === 'Occupied' ? 'bg-sky-100 text-sky-800' :
                    room.status === 'Reserved' ? 'bg-amber-100 text-amber-800' :
                      'bg-rose-100 text-rose-800'
              ]">
                {{ room.statusLabelKh }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 3: MASTER METERS -->
    <div v-else-if="activeTab === 'meters'" class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-3">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
            <Zap class="h-5 w-5" />
          </div>
          <div>
            <h3 class="text-sm font-bold text-slate-900">កុងទ័រភ្លើងមេ (Master Electricity Meter)</h3>
            <p class="text-xs text-slate-500">តាមដានភ្លើងប្រើប្រាស់សរុបក្នុងអគារ</p>
          </div>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs">
          <div class="flex justify-between">
            <span class="text-slate-500">លេខកុងទ័រមេ៖</span>
            <span class="font-bold text-slate-800">{{ property.masterElectricMeter }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">តម្លៃក្នុង ១ kWh៖</span>
            <span class="font-bold text-slate-800">${{ property.electricityRatePerUnit }}</span>
          </div>
        </div>
      </div>

      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-3">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600">
            <Droplets class="h-5 w-5" />
          </div>
          <div>
            <h3 class="text-sm font-bold text-slate-900">កុងទ័រទឹកមេ (Master Water Meter)</h3>
            <p class="text-xs text-slate-500">តាមដានទឹកប្រើប្រាស់សរុបក្នុងអគារ</p>
          </div>
        </div>
        <div class="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs">
          <div class="flex justify-between">
            <span class="text-slate-500">លេខកុងទ័រមេ៖</span>
            <span class="font-bold text-slate-800">{{ property.masterWaterMeter }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-slate-500">តម្លៃក្នុង ១ m³៖</span>
            <span class="font-bold text-slate-800">${{ property.waterRatePerUnit }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- TAB 4: GENERAL DETAILS -->
    <div v-else-if="activeTab === 'details'"
      class="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-4">
      <div class="flex items-center justify-between pb-2 border-b border-slate-100">
        <h3 class="text-sm font-bold text-slate-900">
          ព័ត៌មានលម្អិតនៃអចលនទ្រព្យ
        </h3>
        <Button type="button" variant="link" size="sm" class="text-xs font-semibold text-emerald-600 p-0 h-auto"
          @click="openEditPropertyModal">
          កែប្រែព័ត៌មាន
        </Button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <span class="text-slate-400">ឈ្មោះផ្លូវការ៖</span>
          <p class="font-semibold text-slate-800">{{ property.name }}</p>
        </div>
        <div>
          <span class="text-slate-400">អាសយដ្ឋានពេញលេញ៖</span>
          <p class="font-semibold text-slate-800">{{ property.address }}</p>
        </div>
        <div>
          <span class="text-slate-400">ម្ចាស់កម្មសិទ្ធិ៖</span>
          <p class="font-semibold text-slate-800">{{ property.ownerName }}</p>
        </div>
        <div>
          <span class="text-slate-400">លេខទូរស័ព្ទទាក់ទង៖</span>
          <p class="font-semibold text-slate-800">{{ property.ownerPhone }}</p>
        </div>
      </div>
    </div>

    <!-- ==================== ROOM DIALOG (ADD & EDIT) ==================== -->
    <RoomDialog v-model:open="isRoomDialogOpen" :room="selectedRoom" :property-name="property.name"
      @save="handleSaveRoom" />

    <!-- ==================== DELETE ROOM DIALOG ==================== -->
    <DeleteConfirmDialog v-model:open="isDeleteRoomModalOpen" :title="`Delete Room ${roomToDelete?.roomNumber || ''}?`"
      :description="`តើអ្នកពិតជាចង់លុបបន្ទប់ ${roomToDelete?.roomNumber || ''} នេះមែនទេ?`" confirm-text="លុបចេញ"
      cancel-text="បោះបង់" @confirm="handleConfirmDeleteRoom" />

    <!-- ==================== EDIT PROPERTY DIALOG ==================== -->
    <PropertyEditDialog v-model:open="isEditPropertyModalOpen" :property="property" @save="handleUpdateProperty" />

    <!-- ==================== DELETE PROPERTY CONFIRMATION DIALOG ==================== -->
    <DeleteConfirmDialog v-model:open="isDeletePropertyModalOpen" title="Delete Property?"
      :description="`តើអ្នកពិតជាចង់លុបអចលនទ្រព្យ ${property.name} នេះមែនទេ? រាល់បន្ទប់ និងកំណត់ត្រាទាំងអស់នឹងត្រូវលុបចោល។`"
      confirm-text="លុបអចលនទ្រព្យ" cancel-text="បោះបង់" @confirm="handleConfirmDeleteProperty" />
  </div>
</template>
