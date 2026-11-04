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

// ==================== PROPERTY UPDATE & DELETE ====================
const isEditPropertyModalOpen = ref(false)
const editPropertyForm = ref({
  name: '',
  address: '',
  ownerName: '',
  ownerPhone: '',
  floorsCount: 4
})

function openEditPropertyModal() {
  editPropertyForm.value = {
    name: property.value.name,
    address: property.value.address,
    ownerName: property.value.ownerName,
    ownerPhone: property.value.ownerPhone,
    floorsCount: property.value.floorsCount
  }
  isEditPropertyModalOpen.value = true
}

function handleUpdateProperty() {
  property.value.name = editPropertyForm.value.name
  property.value.address = editPropertyForm.value.address
  property.value.ownerName = editPropertyForm.value.ownerName
  property.value.ownerPhone = editPropertyForm.value.ownerPhone
  property.value.floorsCount = Number(editPropertyForm.value.floorsCount) || 1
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

// ==================== ROOM CREATE, UPDATE & DELETE ====================
const isAddRoomModalOpen = ref(false)
const newRoomForm = ref({
  roomNumber: '',
  floor: 1,
  type: 'Studio',
  areaM2: 32,
  price: 250
})

function handleAddRoom() {
  if (!newRoomForm.value.roomNumber.trim()) return

  rooms.value.push({
    id: `room-${Date.now().toString().slice(-4)}`,
    roomNumber: newRoomForm.value.roomNumber.toUpperCase(),
    floor: Number(newRoomForm.value.floor),
    type: newRoomForm.value.type,
    areaM2: Number(newRoomForm.value.areaM2) || 30,
    price: Number(newRoomForm.value.price) || 200,
    status: 'Available',
    statusLabelKh: 'ទំនេរ',
    electricityReading: 0,
    waterReading: 0
  })

  newRoomForm.value = {
    roomNumber: '',
    floor: 1,
    type: 'Studio',
    areaM2: 32,
    price: 250
  }
  isAddRoomModalOpen.value = false
  showToast('បានបន្ថែមបន្ទប់ថ្មីជោគជ័យ!')
}

// Edit Room
const isEditRoomModalOpen = ref(false)
const editRoomForm = ref<{
  id: string
  roomNumber: string
  floor: number
  type: string
  areaM2: number
  price: number
  status: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance'
}>({
  id: '',
  roomNumber: '',
  floor: 1,
  type: 'Studio',
  areaM2: 32,
  price: 250,
  status: 'Available'
})

function openEditRoomModal(room: RoomItem) {
  editRoomForm.value = {
    id: room.id,
    roomNumber: room.roomNumber,
    floor: room.floor,
    type: room.type,
    areaM2: room.areaM2,
    price: room.price,
    status: room.status
  }
  isEditRoomModalOpen.value = true
}

function handleUpdateRoom() {
  const index = rooms.value.findIndex(r => r.id === editRoomForm.value.id)
  if (index !== -1) {
    const updated = rooms.value[index]
    if (updated) {
      updated.roomNumber = editRoomForm.value.roomNumber.toUpperCase()
      updated.floor = Number(editRoomForm.value.floor)
      updated.type = editRoomForm.value.type
      updated.areaM2 = Number(editRoomForm.value.areaM2)
      updated.price = Number(editRoomForm.value.price)
      updated.status = editRoomForm.value.status
      updated.statusLabelKh = editRoomForm.value.status === 'Available' ? 'ទំនេរ' :
        editRoomForm.value.status === 'Occupied' ? 'ជួលរួច' :
          editRoomForm.value.status === 'Reserved' ? 'កក់ទុក' : 'កំពុងជួសជុល'
    }
    isEditRoomModalOpen.value = false
    showToast('បានធ្វើបច្ចុប្បន្នភាពបន្ទប់ជោគជ័យ!')
  }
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
        <button type="button" @click="openEditPropertyModal"
          class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer">
          <Edit class="h-3.5 w-3.5 text-slate-500" />
          <span>Edit</span>
        </button>

        <!-- Delete Property -->
        <button type="button" @click="isDeletePropertyModalOpen = true"
          class="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer">
          <Trash2 class="h-3.5 w-3.5 text-rose-500" />
          <span>Delete</span>
        </button>

        <!-- Add Room -->
        <button type="button" @click="isAddRoomModalOpen = true"
          class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition cursor-pointer active:scale-95">
          <Plus class="h-4 w-4" />
          <span>បន្ថែមបន្ទប់ថ្មី (Add Room)</span>
        </button>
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
      <div class="mt-6 border-t border-slate-100 pt-4 flex items-center gap-2 overflow-x-auto">
        <button type="button" @click="activeTab = 'rooms'" :class="[
          'inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer shrink-0',
          activeTab === 'rooms'
            ? 'bg-emerald-600 text-white shadow-2xs'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        ]">
          <DoorOpen class="h-4 w-4" />
          <span>បន្ទប់ទាំងអស់ (Rooms &amp; Units)</span>
          <span :class="[
            'rounded-full px-1.5 py-0.2 text-[10px]',
            activeTab === 'rooms' ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
          ]">
            {{ rooms.length }}
          </span>
        </button>

        <button type="button" @click="activeTab = 'floors'" :class="[
          'inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer shrink-0',
          activeTab === 'floors'
            ? 'bg-emerald-600 text-white shadow-2xs'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        ]">
          <Layers class="h-4 w-4" />
          <span>ជាន់ និងប្លង់អគារ (Floors)</span>
          <span class="rounded-full bg-slate-200 px-1.5 py-0.2 text-[10px] text-slate-700">
            {{ property.floorsCount }}
          </span>
        </button>

        <button type="button" @click="activeTab = 'meters'" :class="[
          'inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer shrink-0',
          activeTab === 'meters'
            ? 'bg-emerald-600 text-white shadow-2xs'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        ]">
          <Zap class="h-4 w-4" />
          <span>កុងទ័រមេទឹកភ្លើង (Master Meters)</span>
        </button>

        <button type="button" @click="activeTab = 'details'" :class="[
          'inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer shrink-0',
          activeTab === 'details'
            ? 'bg-emerald-600 text-white shadow-2xs'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        ]">
          <Building2 class="h-4 w-4" />
          <span>ព័ត៌មានទូទៅ (Property Details)</span>
        </button>
      </div>
    </div>

    <!-- TAB 1: ROOMS & UNITS MANAGEMENT -->
    <div v-if="activeTab === 'rooms'" class="space-y-4">
      <!-- Filter Toolbar -->
      <div class="rounded-2xl border border-slate-200/80 bg-white p-3 sm:p-4 shadow-2xs">
        <div class="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          <!-- Room Search -->
          <div class="relative flex-1">
            <Search class="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input v-model="roomSearch" type="text" placeholder="ស្វែងរកតាមលេខបន្ទប់ (A-101) ឬឈ្មោះអ្នកជួល..."
              class="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none transition" />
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

            <div class="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs">
              <button v-for="st in [
                { id: 'All', label: 'ទាំងអស់' },
                { id: 'Available', label: 'ទំនេរ' },
                { id: 'Occupied', label: 'ជួលរួច' },
                { id: 'Maintenance', label: 'ជួសជុល' }
              ]" :key="st.id" type="button" @click="selectedStatus = st.id as any" :class="[
                'px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer shrink-0',
                selectedStatus === st.id
                  ? 'bg-white text-emerald-700 shadow-2xs font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              ]">
                {{ st.label }}
              </button>
            </div>

            <div class="hidden sm:flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1">
              <button type="button" @click="roomViewMode = 'grid'" :class="[
                'p-1.5 rounded-lg text-xs transition cursor-pointer',
                roomViewMode === 'grid' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-400'
              ]">
                <Grid class="h-4 w-4" />
              </button>
              <button type="button" @click="roomViewMode = 'table'" :class="[
                'p-1.5 rounded-lg text-xs transition cursor-pointer',
                roomViewMode === 'table' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-400'
              ]">
                <List class="h-4 w-4" />
              </button>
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

            <!-- Status Badge -->
            <span :class="[
              'rounded-lg px-2 py-0.5 text-[10px] font-semibold flex items-center gap-1',
              room.status === 'Available' ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20' :
                room.status === 'Occupied' ? 'bg-sky-50 text-sky-700 ring-1 ring-sky-600/20' :
                  room.status === 'Reserved' ? 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20' :
                    'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20'
            ]">
              <span :class="[
                'h-1.5 w-1.5 rounded-full',
                room.status === 'Available' ? 'bg-emerald-500' :
                  room.status === 'Occupied' ? 'bg-sky-500' :
                    room.status === 'Reserved' ? 'bg-amber-500' : 'bg-rose-500'
              ]"></span>
              {{ room.statusLabelKh }}
            </span>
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
              <button type="button" @click="openEditRoomModal(room)"
                class="p-1 rounded-md text-slate-400 hover:text-emerald-600 hover:bg-slate-100 transition cursor-pointer"
                title="Edit Room">
                <Edit class="h-3.5 w-3.5" />
              </button>
              <button type="button" @click="openDeleteRoomModal(room)"
                class="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-slate-100 transition cursor-pointer"
                title="Delete Room">
                <Trash2 class="h-3.5 w-3.5" />
              </button>
            </div>

            <NuxtLink :to="`/properties/${property.id}/${room.id}`"
              class="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition shadow-2xs">
              <span>មើលលម្អិត</span>
              <ChevronRight class="h-3 w-3" />
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Rooms Table View -->
      <div v-else class="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead
              class="border-b border-slate-200 bg-slate-50/70 text-slate-500 font-medium uppercase tracking-wider text-[11px]">
              <tr>
                <th class="px-4 py-3">លេខបន្ទប់</th>
                <th class="px-3 py-3">ជាន់</th>
                <th class="px-3 py-3">ប្រភេទ &amp; ទំហំ</th>
                <th class="px-3 py-3">ស្ថានភាព</th>
                <th class="px-4 py-3">អ្នកជួលបច្ចុប្បន្ន</th>
                <th class="px-3 py-3">តម្លៃជួល</th>
                <th class="px-3 py-3">កុងទ័រ (ភ្លើង/ទឹក)</th>
                <th class="px-4 py-3 text-right">សកម្មភាព</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="room in filteredRooms" :key="room.id" class="hover:bg-slate-50/80 transition">
                <td class="px-4 py-3 font-bold text-slate-900">
                  <NuxtLink :to="`/properties/${property.id}/${room.id}`" class="hover:text-emerald-600">
                    {{ room.roomNumber }}
                  </NuxtLink>
                </td>
                <td class="px-3 py-3 text-slate-600">ជាន់ទី {{ room.floor }}</td>
                <td class="px-3 py-3 text-slate-600">{{ room.type }} ({{ room.areaM2 }}m²)</td>
                <td class="px-3 py-3">
                  <span :class="[
                    'rounded-md px-2 py-0.5 text-[10px] font-semibold',
                    room.status === 'Available' ? 'bg-emerald-50 text-emerald-700' :
                      room.status === 'Occupied' ? 'bg-sky-50 text-sky-700' :
                        room.status === 'Reserved' ? 'bg-amber-50 text-amber-700' :
                          'bg-rose-50 text-rose-700'
                  ]">
                    {{ room.statusLabelKh }}
                  </span>
                </td>
                <td class="px-4 py-3 text-slate-800">
                  {{ room.tenantName || '—' }}
                </td>
                <td class="px-3 py-3 font-bold text-slate-900">${{ room.price }}/ខែ</td>
                <td class="px-3 py-3 text-slate-500 text-[11px]">
                  ⚡ {{ room.electricityReading }} / 💧 {{ room.waterReading }}
                </td>
                <td class="px-4 py-3 text-right">
                  <div class="flex items-center justify-end gap-1.5">
                    <button type="button" @click="openEditRoomModal(room)"
                      class="p-1 rounded-md text-slate-400 hover:text-emerald-600 transition" title="Edit Room">
                      <Edit class="h-3.5 w-3.5" />
                    </button>
                    <button type="button" @click="openDeleteRoomModal(room)"
                      class="p-1 rounded-md text-slate-400 hover:text-rose-600 transition" title="Delete Room">
                      <Trash2 class="h-3.5 w-3.5" />
                    </button>
                    <NuxtLink :to="`/properties/${property.id}/${room.id}`"
                      class="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition">
                      លម្អិត
                    </NuxtLink>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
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
        <button type="button" @click="openEditPropertyModal"
          class="text-xs font-semibold text-emerald-600 hover:underline">
          កែប្រែព័ត៌មាន
        </button>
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

    <!-- ==================== ADD ROOM MODAL ==================== -->
    <div v-if="isAddRoomModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs animate-in fade-in-0">
      <div class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 class="text-sm font-bold text-slate-900">បន្ថែមបន្ទប់ថ្មី (Add Room)</h3>
          <button type="button" @click="isAddRoomModalOpen = false"
            class="text-slate-400 hover:text-slate-600 cursor-pointer">
            ✕
          </button>
        </div>

        <form @submit.prevent="handleAddRoom" class="mt-4 space-y-3 text-xs">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">លេខបន្ទប់ (Room #) *</label>
              <input v-model="newRoomForm.roomNumber" required type="text" placeholder="ឧ. A-105"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">ជាន់ទី (Floor)</label>
              <select v-model="newRoomForm.floor"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none">
                <option :value="1">ជាន់ទី ១</option>
                <option :value="2">ជាន់ទី ២</option>
                <option :value="3">ជាន់ទី ៣</option>
                <option :value="4">ជាន់ទី ៤</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">ប្រភេទបន្ទប់</label>
              <select v-model="newRoomForm.type"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none">
                <option value="Studio">Studio</option>
                <option value="1 Bedroom">1 Bedroom</option>
                <option value="2 Bedrooms">2 Bedrooms</option>
                <option value="Penthouse">Penthouse</option>
              </select>
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">ទំហំ (m²)</label>
              <input v-model="newRoomForm.areaM2" type="number"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
          </div>

          <div>
            <label class="block font-medium text-slate-700 mb-1">តម្លៃជួលប្រចាំខែ (USD) *</label>
            <input v-model="newRoomForm.price" required type="number"
              class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
          </div>

          <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" @click="isAddRoomModalOpen = false"
              class="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-700 cursor-pointer">
              បោះបង់
            </button>
            <button type="submit"
              class="rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700 cursor-pointer">
              រក្សាទុក (Save)
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- ==================== EDIT ROOM MODAL ==================== -->
    <div v-if="isEditRoomModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs animate-in fade-in-0">
      <div class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 class="text-sm font-bold text-slate-900">កែប្រែបន្ទប់ (Edit Room {{ editRoomForm.roomNumber }})</h3>
          <button type="button" @click="isEditRoomModalOpen = false"
            class="text-slate-400 hover:text-slate-600 cursor-pointer">
            ✕
          </button>
        </div>

        <form @submit.prevent="handleUpdateRoom" class="mt-4 space-y-3 text-xs">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">លេខបន្ទប់ (Room #) *</label>
              <input v-model="editRoomForm.roomNumber" required type="text"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">ជាន់ទី (Floor)</label>
              <select v-model="editRoomForm.floor"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none">
                <option :value="1">ជាន់ទី ១</option>
                <option :value="2">ជាន់ទី ២</option>
                <option :value="3">ជាន់ទី ៣</option>
                <option :value="4">ជាន់ទី ៤</option>
              </select>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">ប្រភេទបន្ទប់</label>
              <select v-model="editRoomForm.type"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none">
                <option value="Studio">Studio</option>
                <option value="1 Bedroom">1 Bedroom</option>
                <option value="2 Bedrooms">2 Bedrooms</option>
                <option value="Penthouse">Penthouse</option>
              </select>
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">ទំហំ (m²)</label>
              <input v-model="editRoomForm.areaM2" type="number"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">តម្លៃជួលប្រចាំខែ (USD)</label>
              <input v-model="editRoomForm.price" type="number"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">ស្ថានភាព (Status)</label>
              <select v-model="editRoomForm.status"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none">
                <option value="Available">ទំនេរ (Available)</option>
                <option value="Occupied">ជួលរួច (Occupied)</option>
                <option value="Reserved">កក់ទុក (Reserved)</option>
                <option value="Maintenance">កំពុងជួសជុល (Maintenance)</option>
              </select>
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" @click="isEditRoomModalOpen = false"
              class="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-700 cursor-pointer">
              បោះបង់
            </button>
            <button type="submit"
              class="rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700 cursor-pointer">
              ធ្វើបច្ចុប្បន្នភាព (Update)
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- ==================== DELETE ROOM DIALOG ==================== -->
    <div v-if="isDeleteRoomModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs animate-in fade-in-0">
      <div class="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl text-center">
        <div class="mx-auto h-12 w-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-3">
          <AlertTriangle class="h-6 w-6" />
        </div>
        <h3 class="text-base font-bold text-slate-900">
          Delete Room {{ roomToDelete?.roomNumber }}?
        </h3>
        <p class="text-xs text-slate-500 mt-2">
          តើអ្នកពិតជាចង់លុបបន្ទប់ <span class="font-bold text-slate-800">{{ roomToDelete?.roomNumber }}</span> នេះមែនទេ?
        </p>

        <div class="mt-5 flex items-center justify-center gap-2">
          <button type="button" @click="isDeleteRoomModalOpen = false"
            class="flex-1 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer">
            បោះបង់
          </button>
          <button type="button" @click="handleConfirmDeleteRoom"
            class="flex-1 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 transition cursor-pointer">
            លុបចេញ
          </button>
        </div>
      </div>
    </div>

    <!-- ==================== EDIT PROPERTY MODAL ==================== -->
    <div v-if="isEditPropertyModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs animate-in fade-in-0">
      <div class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 class="text-sm font-bold text-slate-900">កែប្រែព័ត៌មានអចលនទ្រព្យ (Edit Property)</h3>
          <button type="button" @click="isEditPropertyModalOpen = false"
            class="text-slate-400 hover:text-slate-600 cursor-pointer">
            ✕
          </button>
        </div>

        <form @submit.prevent="handleUpdateProperty" class="mt-4 space-y-3 text-xs">
          <div>
            <label class="block font-medium text-slate-700 mb-1">ឈ្មោះអចលនទ្រព្យ *</label>
            <input v-model="editPropertyForm.name" required type="text"
              class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">អាសយដ្ឋាន</label>
            <input v-model="editPropertyForm.address" type="text"
              class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">ម្ចាស់កម្មសិទ្ធិ</label>
              <input v-model="editPropertyForm.ownerName" type="text"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">លេខទូរស័ព្ទ</label>
              <input v-model="editPropertyForm.ownerPhone" type="text"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <button type="button" @click="isEditPropertyModalOpen = false"
              class="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-700 cursor-pointer">
              បោះបង់
            </button>
            <button type="submit"
              class="rounded-xl bg-emerald-600 px-4 py-2 font-semibold text-white hover:bg-emerald-700 cursor-pointer">
              រក្សាទុក
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- ==================== DELETE PROPERTY CONFIRMATION ==================== -->
    <div v-if="isDeletePropertyModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs animate-in fade-in-0">
      <div class="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl text-center">
        <div class="mx-auto h-12 w-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-3">
          <AlertTriangle class="h-6 w-6" />
        </div>
        <h3 class="text-base font-bold text-slate-900">
          Delete Property?
        </h3>
        <p class="text-xs text-slate-500 mt-2">
          តើអ្នកពិតជាចង់លុបអចលនទ្រព្យ <span class="font-bold text-slate-800">{{ property.name }}</span> នេះមែនទេ?
          រាល់បន្ទប់ និងកំណត់ត្រាទាំងអស់នឹងត្រូវលុបចោល។
        </p>

        <div class="mt-5 flex items-center justify-center gap-2">
          <button type="button" @click="isDeletePropertyModalOpen = false"
            class="flex-1 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer">
            បោះបង់
          </button>
          <button type="button" @click="handleConfirmDeleteProperty"
            class="flex-1 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 transition cursor-pointer">
            លុបអចលនទ្រព្យ
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
