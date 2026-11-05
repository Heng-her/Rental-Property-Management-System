<script setup lang="ts">
import {
  Building2,
  ArrowLeft,
  Plus,
  Search,
  DoorOpen,
  MapPin,
  Grid,
  List,
  CheckCircle2,
  Zap,
  Droplets,
  Layers,
  Gauge,
  ChevronRight,
} from '@lucide/vue'
import AppSelect from '~/components/ui/AppSelect.vue'
import AppTabs, { type TabItem } from '~/components/ui/AppTabs.vue'
import Button from '~/components/ui/button/Button.vue'
import Input from '~/components/ui/input/Input.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import RoomList, { type RoomItem } from '~/components/properties/RoomList.vue'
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
  name: 'Sunrise Luxury Apartment',
  nameEn: 'Sunrise Luxury Apartment',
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

// Active Tab State with URL Query Synchronization (?tab=rooms, floors, meters, details)
type PropertyTab = 'rooms' | 'floors' | 'meters' | 'details'

const TAB_ALIASES: Record<string, PropertyTab> = {
  rooms: 'rooms',
  room: 'rooms',
  floors: 'floors',
  floor: 'floors',
  meters: 'meters',
  meter: 'meters',
  metter: 'meters',
  metters: 'meters',
  details: 'details',
  detail: 'details'
}

function resolveTabFromQuery(queryVal: unknown): PropertyTab {
  if (typeof queryVal === 'string') {
    const key = queryVal.trim().toLowerCase()
    if (TAB_ALIASES[key]) return TAB_ALIASES[key]
  }
  return 'rooms'
}

const activeTab = ref<PropertyTab>(resolveTabFromQuery(route.query.tab))

// Sync URL query when activeTab changes
watch(activeTab, (newTab) => {
  if (route.query.tab !== newTab) {
    router.replace({
      query: {
        ...route.query,
        tab: newTab
      }
    })
  }
})

// Sync activeTab when URL query changes (e.g. Browser Back/Forward navigation)
watch(
  () => route.query.tab,
  (newQuery) => {
    const resolved = resolveTabFromQuery(newQuery)
    if (resolved !== activeTab.value) {
      activeTab.value = resolved
    }
  }
)

// Rooms Data for this Property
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
    imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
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
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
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
    imageUrl: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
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
    imageUrl: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=600&q=80',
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
    imageUrl: 'https://images.unsplash.com/photo-1540518614846-7ede433c4ef4?auto=format&fit=crop&w=600&q=80',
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
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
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

// Sync route.query.floor on load and when it changes
watch(
  () => route.query.floor,
  (newFloor) => {
    if (newFloor) {
      selectedFloor.value = String(newFloor)
    }
  },
  { immediate: true }
)

// Helper to navigate to rooms tab filtered to a specific floor
function goToFloorRooms(floorNum: number | string) {
  selectedFloor.value = String(floorNum)
  activeTab.value = 'rooms'
  router.replace({
    query: {
      ...route.query,
      tab: 'rooms',
      floor: String(floorNum)
    }
  })
}

function getRoomStatusConfig(status: string) {
  switch (status) {
    case 'Available':
      return {
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/90 shadow-2xs',
        dotClass: 'bg-blue-500'
      }
    case 'Occupied':
      return {
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/90 shadow-2xs',
        dotClass: 'bg-emerald-500'
      }
    case 'Reserved':
      return {
        badgeClass: 'bg-purple-50 text-purple-700 border-purple-200/90 shadow-2xs',
        dotClass: 'bg-purple-500'
      }
    case 'Overdue':
      return {
        badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/90 shadow-2xs',
        dotClass: 'bg-rose-500'
      }
    case 'Maintenance':
    default:
      return {
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/90 shadow-2xs',
        dotClass: 'bg-amber-500'
      }
  }
}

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

// Occupancy Rate Calculation (%)
const occupancyRate = computed(() => {
  if (!rooms.value.length) return 0
  return Math.round((occupiedCount.value / rooms.value.length) * 100)
})

// Room Status SVG Donut Chart Metrics (Circumference ~ 163.36 for r = 26)
const roomChartMetrics = computed(() => {
  const total = rooms.value.length || 1
  const C = 163.3628 // 2 * Math.PI * 26

  const occupiedLen = (occupiedCount.value / total) * C
  const availableLen = (availableCount.value / total) * C
  const reservedLen = (reservedCount.value / total) * C
  const maintenanceLen = (maintenanceCount.value / total) * C

  return {
    occupiedStroke: `${occupiedLen} ${C}`,
    occupiedOffset: 0,
    availableStroke: `${availableLen} ${C}`,
    availableOffset: -occupiedLen,
    reservedStroke: `${reservedLen} ${C}`,
    reservedOffset: -(occupiedLen + availableLen),
    maintenanceStroke: `${maintenanceLen} ${C}`,
    maintenanceOffset: -(occupiedLen + availableLen + reservedLen)
  }
})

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
    icon: Gauge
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
    status: room.status,
    imageUrl: room.imageUrl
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
        updated.imageUrl = data.imageUrl || undefined
        if (data.status) {
          updated.status = data.status
          updated.statusLabelKh = data.status === 'Available' ? 'ទំនេរ' :
            data.status === 'Occupied' ? 'ជួលរួច' :
              data.status === 'Reserved' ? 'កក់ទុក' :
                data.status === 'Overdue' ? 'ហួសកំណត់' : 'កំពុងជួសជុល'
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
      imageUrl: data.imageUrl || undefined,
      statusLabelKh: data.status === 'Occupied' ? 'ជួលរួច' :
        data.status === 'Reserved' ? 'កក់ទុក' :
          data.status === 'Overdue' ? 'ហួសកំណត់' :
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
    <div class="flex items-center justify-between gap-2.5 sm:gap-3">
      <NuxtLink to="/properties?view=list"
        class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-emerald-700 transition rounded-lg hover:bg-slate-100 px-2.5 py-1 bg-accent shrink-0">
        <ArrowLeft class="h-4 w-4" />
        <span>ត្រឡប់</span>
      </NuxtLink>

      <!-- Add room -->
      <Button type="button" variant="primary" size="sm" class="shrink-0" @click="openAddRoomModal">
        <Plus class="h-4 w-4" />
        <span>បន្ថែមបន្ទប់ថ្មី (Add Room)</span>
      </Button>
    </div>

    <!-- Hero / Property Overview Card -->
    <div class="rounded-2xl border border-slate-200/90 bg-white px-4 sm:px-5 shadow-2xs">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4 lg:gap-6">
        <!-- Property Info Left -->
        <div class="space-y-2">

          <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {{ property.name }}
          </h1>

          <div class="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-xs sm:text-sm text-slate-500">
            <div class="flex items-center gap-1.5">
              <MapPin class="h-4 w-4 text-slate-400 shrink-0" />
              <span>{{ property.address }}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <AppAvatar size="xs" :name="property.ownerName" />
              <span>ម្ចាស់៖ {{ property.ownerName }} ({{ property.ownerPhone }})</span>
            </div>
          </div>
        </div>

        <!-- KPI Mini Stats / Rooms Donut Chart -->
        <div class="flex items-center gap-3.5 sm:gap-7 shrink-0">
          <!-- Donut Ring Chart -->
          <div class="relative flex items-center justify-center shrink-0">
            <svg class="h-14 w-14 sm:h-28 sm:w-28 -rotate-90 transform" viewBox="0 0 64 64">
              <!-- Background circle -->
              <circle cx="32" cy="32" r="26" class="stroke-slate-100 fill-none" stroke-width="5" />
              <!-- Occupied (Emerald) -->
              <circle v-if="occupiedCount > 0" cx="32" cy="32" r="26"
                class="stroke-emerald-500 fill-none transition-all duration-500 ease-out" stroke-width="5"
                :stroke-dasharray="roomChartMetrics.occupiedStroke"
                :stroke-dashoffset="roomChartMetrics.occupiedOffset" />
              <!-- Available (Blue) -->
              <circle v-if="availableCount > 0" cx="32" cy="32" r="26"
                class="stroke-blue-500 fill-none transition-all duration-500 ease-out" stroke-width="5"
                :stroke-dasharray="roomChartMetrics.availableStroke"
                :stroke-dashoffset="roomChartMetrics.availableOffset" />
              <!-- Reserved (Purple) -->
              <circle v-if="reservedCount > 0" cx="32" cy="32" r="26"
                class="stroke-purple-500 fill-none transition-all duration-500 ease-out" stroke-width="5"
                :stroke-dasharray="roomChartMetrics.reservedStroke"
                :stroke-dashoffset="roomChartMetrics.reservedOffset" />
              <!-- Maintenance (Amber) -->
              <circle v-if="maintenanceCount > 0" cx="32" cy="32" r="26"
                class="stroke-amber-500 fill-none transition-all duration-500 ease-out" stroke-width="5"
                :stroke-dasharray="roomChartMetrics.maintenanceStroke"
                :stroke-dashoffset="roomChartMetrics.maintenanceOffset" />
            </svg>

            <!-- Center Occupancy Percentage -->
            <div class="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
              <span class="text-xs sm:text-2xl font-black text-slate-900 leading-none">{{ occupancyRate }}%</span>
              <span
                class="text-[8px] sm:text-xs font-bold text-slate-400 uppercase mt-0.5 sm:mt-1 tracking-tight">ជួលបាន</span>
            </div>
          </div>

          <!-- Legend & Counts Grid -->
          <div class="grid grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-1.5 sm:gap-y-3">
            <!-- Total Rooms -->
            <div class="flex items-center gap-1.5 sm:gap-2.5">
              <span class="h-2 w-2 sm:h-3.5 sm:w-3.5 rounded-full bg-slate-400 shrink-0" />
              <span class="text-slate-600 font-medium sm:font-semibold text-xs sm:text-lg">សរុប៖</span>
              <span class="font-bold sm:font-black text-slate-900 text-sm sm:text-2xl leading-none">{{ rooms.length
                }}</span>
            </div>

            <!-- Occupied -->
            <div class="flex items-center gap-1.5 sm:gap-2.5">
              <span class="h-2 w-2 sm:h-3.5 sm:w-3.5 rounded-full bg-emerald-500 shrink-0" />
              <span class="text-slate-600 font-medium sm:font-semibold text-xs sm:text-lg">ជួលរួច៖</span>
              <span class="font-bold sm:font-black text-emerald-700 text-sm sm:text-2xl leading-none">{{ occupiedCount
                }}</span>
            </div>

            <!-- Available -->
            <div class="flex items-center gap-1.5 sm:gap-2.5">
              <span class="h-2 w-2 sm:h-3.5 sm:w-3.5 rounded-full bg-blue-500 shrink-0" />
              <span class="text-slate-600 font-medium sm:font-semibold text-xs sm:text-lg">ទំនេរ៖</span>
              <span class="font-bold sm:font-black text-blue-700 text-sm sm:text-2xl leading-none">{{ availableCount
                }}</span>
            </div>

            <!-- Reserved -->
            <div class="flex items-center gap-1.5 sm:gap-2.5">
              <span class="h-2 w-2 sm:h-3.5 sm:w-3.5 rounded-full bg-purple-500 shrink-0" />
              <span class="text-slate-600 font-medium sm:font-semibold text-xs sm:text-lg">កក់ទុក៖</span>
              <span class="font-bold sm:font-black text-purple-700 text-sm sm:text-2xl leading-none">{{ reservedCount
                }}</span>
            </div>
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
              class="w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-4 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus-visible:border-emerald-500 focus-visible:bg-white h-9" />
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
                { id: 'Reserved', label: 'កក់ទុក' },
                { id: 'Maintenance', label: 'ជួសជុល' }
              ]" :key="st.id" type="button" variant="ghost" size="xs" :class="[
                'h-8 px-3 rounded-lg text-xs sm:text-sm font-medium transition shrink-0',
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

      <!-- Room List Component (Grid & Table View) -->
      <RoomList :rooms="filteredRooms" :property-id="property.id" :view-mode="roomViewMode" @edit="openEditRoomModal"
        @delete="openDeleteRoomModal" @copied="showToast($event)" />
    </div>

    <!-- TAB 2: FLOORS & LAYOUT -->
    <div v-else-if="activeTab === 'floors'" class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div v-for="floorNum in property.floorsCount" :key="floorNum"
          class="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs flex flex-col justify-between hover:border-slate-300 hover:shadow-xs transition-all">
          <div>
            <!-- Clickable Floor Header: Navigates to Rooms filtered by this floor -->
            <button type="button" @click="goToFloorRooms(floorNum)"
              class="w-full pb-3 border-b border-slate-100 flex items-center justify-between text-left group cursor-pointer"
              title="ចុចដើម្បីមើលបន្ទប់ទាំងអស់ក្នុងជាន់ទី {{ floorNum }}">
              <div class="flex items-center gap-2.5">
                <div
                  class="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  F{{ floorNum }}
                </div>
                <div>
                  <h3
                    class="font-bold text-slate-900 group-hover:text-emerald-700 transition text-sm sm:text-base leading-tight">
                    ជាន់ទី {{ floorNum }} (Floor {{ floorNum }})
                  </h3>
                  <span class="text-[11px] text-slate-400 font-medium block mt-0.5">
                    {{rooms.filter(r => r.floor === floorNum && r.status === 'Occupied').length}}/{{rooms.filter(r =>
                      r.floor === floorNum).length}} ជួលរួច
                  </span>
                </div>
              </div>
              <ChevronRight
                class="h-4 w-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition" />
            </button>

            <!-- Rooms in Floor list: Click any room to go directly to room details -->
            <div class="mt-3.5 space-y-2">
              <NuxtLink v-for="room in rooms.filter(r => r.floor === floorNum)" :key="room.id"
                :to="`/properties/${propertyId}/${room.id}`"
                class="group flex items-center justify-between p-2.5 rounded-xl bg-slate-50/80 border border-slate-100 hover:bg-emerald-50/60 hover:border-emerald-300/80 transition-all cursor-pointer text-sm"
                title="ចុចដើម្បីមើលព័ត៌មានលម្អិតបន្ទប់">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="font-bold text-slate-900 group-hover:text-emerald-700 transition text-xs sm:text-sm">
                    {{ room.roomNumber }}
                  </span>
                  <span class="text-xs text-slate-400 font-medium truncate">({{ room.type }})</span>
                </div>

                <div class="flex items-center gap-1.5 shrink-0">
                  <Badge :class="getRoomStatusConfig(room.status).badgeClass"
                    class="text-[10px] font-semibold py-0.5 px-2 gap-1 shadow-2xs">
                    <span :class="['h-1.5 w-1.5 rounded-full shrink-0', getRoomStatusConfig(room.status).dotClass]" />
                    <span>{{ room.statusLabelKh }}</span>
                  </Badge>
                  <ChevronRight
                    class="h-3.5 w-3.5 text-slate-300 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition" />
                </div>
              </NuxtLink>
            </div>
          </div>

          <!-- Bottom Action Button to view all rooms in this floor -->
          <Button type="button" variant="subtle-primary" size="sm"
            class="w-full justify-center text-xs font-semibold mt-4 h-8" @click="goToFloorRooms(floorNum)">
            <span>មើលបន្ទប់ទាំងអស់ក្នុងជាន់ទី {{ floorNum }}</span>
            <ChevronRight class="h-3.5 w-3.5 ml-1" />
          </Button>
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
            <h3 class="text-base font-bold text-slate-900">កុងទ័រភ្លើងមេ (Master Electricity Meter)</h3>
            <p class="text-sm text-slate-500">តាមដានភ្លើងប្រើប្រាស់សរុបក្នុងអគារ</p>
          </div>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 text-sm">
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
            <h3 class="text-base font-bold text-slate-900">កុងទ័រទឹកមេ (Master Water Meter)</h3>
            <p class="text-sm text-slate-500">តាមដានទឹកប្រើប្រាស់សរុបក្នុងអគារ</p>
          </div>
        </div>
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1.5 text-sm">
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
        <h3 class="text-base font-bold text-slate-900">
          ព័ត៌មានលម្អិតនៃអចលនទ្រព្យ
        </h3>
        <Button type="button" variant="link" size="sm" class="text-sm font-semibold text-emerald-600 p-0 h-auto"
          @click="openEditPropertyModal">
          កែប្រែព័ត៌មាន
        </Button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <span class="text-xs text-slate-400">ឈ្មោះផ្លូវការ៖</span>
          <p class="font-semibold text-slate-800 mt-0.5">{{ property.name }}</p>
        </div>
        <div>
          <span class="text-xs text-slate-400">អាសយដ្ឋានពេញលេញ៖</span>
          <p class="font-semibold text-slate-800 mt-0.5">{{ property.address }}</p>
        </div>
        <div>
          <span class="text-xs text-slate-400">ម្ចាស់កម្មសិទ្ធិ៖</span>
          <p class="font-semibold text-slate-800 mt-0.5">{{ property.ownerName }}</p>
        </div>
        <div>
          <span class="text-xs text-slate-400">លេខទូរស័ព្ទទាក់ទង៖</span>
          <p class="font-semibold text-slate-800 mt-0.5">{{ property.ownerPhone }}</p>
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
