<script setup lang="ts">
import {
  MapPin,
  Building2,
  DoorOpen,
  Plus,
  Search,
  Grid,
  List,
  ChevronDown,
  X,
  Edit,
  Trash2,
  AlertTriangle,
  CheckCircle2
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import AppSelect from '~/components/ui/AppSelect.vue'

definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Properties - SmartRent'
})

interface PropertyItem {
  id: string
  name: string
  location: string
  priceText: string
  unitsCount: number
  statusType: 'rent' | 'due' | 'empty'
  image: string
  tenants: string[]
  totalTenantsCount: number
  propertyType: 'Apartment' | 'Condo' | 'Villa' | 'Commercial'
}

const properties = ref<PropertyItem[]>([
  {
    id: 'prop-01',
    name: 'Whispering Pines Estate',
    location: 'Tuol Kouk, Phnom Penh',
    priceText: '$280.0/Room',
    unitsCount: 24,
    statusType: 'rent',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
    tenants: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80'
    ],
    totalTenantsCount: 20,
    propertyType: 'Apartment'
  },
  // {
  //   id: 'prop-02',
  //   name: 'Horizon Vista Estates',
  //   location: 'BKK 1, Phnom Penh',
  //   priceText: '$450.0/Flat',
  //   unitsCount: 32,
  //   statusType: 'rent',
  //   image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
  //   tenants: [
  //     'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80',
  //     'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80',
  //     'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80'
  //   ],
  //   totalTenantsCount: 29,
  //   propertyType: 'Condo'
  // },
])

// Filter & Search states
const searchQuery = ref('')
const selectedType = ref('All')
const selectedLocation = ref('All')
const viewMode = ref<'grid' | 'table'>('grid')

const filteredProperties = computed(() => {
  return properties.value.filter(item => {
    const query = searchQuery.value.toLowerCase().trim()
    const matchesSearch = !query ||
      item.name.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query)

    const matchesType = selectedType.value === 'All' || item.propertyType === selectedType.value
    const matchesLocation = selectedLocation.value === 'All' || item.location.includes(selectedLocation.value)

    return matchesSearch && matchesType && matchesLocation
  })
})

// Toast Feedback Notification
const toastMessage = ref<string | null>(null)
function showToast(message: string) {
  toastMessage.value = message
  setTimeout(() => {
    toastMessage.value = null
  }, 3000)
}

// ==================== CREATE PROPERTY ====================
const isAddModalOpen = ref(false)
const isSubmittingAdd = ref(false)
const newForm = ref({
  name: '',
  location: '',
  priceText: '$250/Room',
  unitsCount: 12,
  propertyType: 'Apartment' as 'Apartment' | 'Condo' | 'Villa' | 'Commercial'
})

function handleAddProperty() {
  if (!newForm.value.name.trim()) return

  isSubmittingAdd.value = true
  setTimeout(() => {
    properties.value.unshift({
      id: `prop-${Date.now().toString().slice(-4)}`,
      name: newForm.value.name,
      location: newForm.value.location || 'Phnom Penh',
      priceText: newForm.value.priceText,
      unitsCount: Number(newForm.value.unitsCount) || 10,
      statusType: 'rent',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
      tenants: [],
      totalTenantsCount: 0,
      propertyType: newForm.value.propertyType
    })

    newForm.value = {
      name: '',
      location: '',
      priceText: '$250/Room',
      unitsCount: 12,
      propertyType: 'Apartment'
    }
    isSubmittingAdd.value = false
    isAddModalOpen.value = false
    showToast('បានបង្កើតអចលនទ្រព្យថ្មីដោយជោគជ័យ!')
  }, 400)
}

// ==================== UPDATE / EDIT PROPERTY ====================
const isEditModalOpen = ref(false)
const isSubmittingEdit = ref(false)
const editForm = ref<{
  id: string
  name: string
  location: string
  priceText: string
  unitsCount: number
  propertyType: 'Apartment' | 'Condo' | 'Villa' | 'Commercial'
  statusType: 'rent' | 'due' | 'empty'
}>({
  id: '',
  name: '',
  location: '',
  priceText: '',
  unitsCount: 0,
  propertyType: 'Apartment',
  statusType: 'rent'
})

function openEditModal(prop: PropertyItem) {
  editForm.value = {
    id: prop.id,
    name: prop.name,
    location: prop.location,
    priceText: prop.priceText,
    unitsCount: prop.unitsCount,
    propertyType: prop.propertyType,
    statusType: prop.statusType
  }
  isEditModalOpen.value = true
}

function handleUpdateProperty() {
  isSubmittingEdit.value = true
  setTimeout(() => {
    const index = properties.value.findIndex(p => p.id === editForm.value.id)
    if (index !== -1) {
      const updated = properties.value[index]
      if (updated) {
        updated.name = editForm.value.name
        updated.location = editForm.value.location
        updated.priceText = editForm.value.priceText
        updated.unitsCount = Number(editForm.value.unitsCount) || 1
        updated.propertyType = editForm.value.propertyType
        updated.statusType = editForm.value.statusType
      }
      isSubmittingEdit.value = false
      isEditModalOpen.value = false
      showToast('បានធ្វើបច្ចុប្បន្នភាពព័ត៌មានអចលនទ្រព្យជោគជ័យ!')
    }
  }, 400)
}

// ==================== DELETE PROPERTY ====================
const isDeleteModalOpen = ref(false)
const isSubmittingDelete = ref(false)
const propertyToDelete = ref<PropertyItem | null>(null)

function openDeleteModal(prop: PropertyItem) {
  propertyToDelete.value = prop
  isDeleteModalOpen.value = true
}

function handleConfirmDelete() {
  if (!propertyToDelete.value) return
  isSubmittingDelete.value = true
  setTimeout(() => {
    const id = propertyToDelete.value?.id
    properties.value = properties.value.filter(p => p.id !== id)
    isSubmittingDelete.value = false
    isDeleteModalOpen.value = false
    propertyToDelete.value = null
    showToast('បានលុបអចលនទ្រព្យជោគជ័យ!')
  }, 400)
}

// ==================== AUTO-SHOW DETAIL FOR SINGLE PROPERTY ====================
// If an owner/manager only has 1 property, directly open its detail hub page (/properties/:id)
// unless user explicitly navigates to ?view=list (e.g. from breadcrumb 'Properties ទាំងអស់')
const route = useRoute()

function checkSinglePropertyRedirect() {
  if (properties.value.length === 1 && route.query.view !== 'list') {
    const singlePropId = properties.value[0]?.id || 'prop-01'
    navigateTo(`/properties/${singlePropId}`, { replace: true })
  }
}

onMounted(() => {
  checkSinglePropertyRedirect()
})

watch(() => properties.value.length, () => {
  checkSinglePropertyRedirect()
})

watch(() => route.query.view, () => {
  checkSinglePropertyRedirect()
})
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

    <!-- Top Bar: Title & Right Action -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <h1 class="text-2xl font-bold tracking-tight text-slate-900">
        Property
      </h1>

      <div class="flex items-center gap-3">
        <!-- Search by Location -->
        <div class="relative w-56 sm:w-64">
          <input v-model="searchQuery" type="text" placeholder="Search by Location"
            class="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:outline-none transition shadow-2xs" />
          <MapPin class="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        </div>

        <!-- Add Property Button (Using Reusable Button) -->
        <Button variant="primary" size="sm" :icon="Plus" @click="isAddModalOpen = true">
          Add Properties
        </Button>
      </div>
    </div>

    <!-- Filters Row -->
    <div class="flex flex-wrap items-center justify-between gap-4 pb-1">
      <div class="flex flex-wrap items-center gap-3 text-xs text-slate-600">
        <!-- Type Filter using Reusable AppSelect -->
        <AppSelect v-model="selectedType" prefix="Type:" :options="[
          { label: 'All Properties', value: 'All' },
          { label: 'Apartments', value: 'Apartment' },
          { label: 'Condominiums', value: 'Condo' },
          { label: 'Villas & Houses', value: 'Villa' }
        ]" size="sm" trigger-class="w-auto min-w-[150px] font-semibold text-slate-800" />

        <!-- Location Filter using Reusable AppSelect -->
        <AppSelect v-model="selectedLocation" prefix="Location:" :options="[
          { label: 'All Locations', value: 'All' },
          { label: 'Tuol Kouk', value: 'Tuol Kouk' },
          { label: 'BKK 1', value: 'BKK 1' },
          { label: 'Chamkarmon', value: 'Chamkarmon' },
          { label: 'Sen Sok', value: 'Sen Sok' },
          { label: 'Chroy Changvar', value: 'Chroy Changvar' },
          { label: 'Daun Penh', value: 'Daun Penh' }
        ]" size="sm" trigger-class="w-auto min-w-[145px] font-semibold text-slate-800" />
      </div>

      <!-- Grid / List Switcher Icons -->
      <div class="flex items-center gap-1.5 text-slate-400">
        <button type="button" @click="viewMode = 'grid'" :class="[
          'p-1.5 rounded-lg transition cursor-pointer',
          viewMode === 'grid' ? 'text-emerald-600 bg-emerald-50' : 'hover:text-slate-600'
        ]" title="Grid view">
          <Grid class="h-4 w-4" />
        </button>
        <button type="button" @click="viewMode = 'table'" :class="[
          'p-1.5 rounded-lg transition cursor-pointer',
          viewMode === 'table' ? 'text-emerald-600 bg-emerald-50' : 'hover:text-slate-600'
        ]" title="List view">
          <List class="h-4 w-4" />
        </button>
      </div>
    </div>

    <!-- Properties Cards Grid (Matching properties-v3.png style) -->
    <div v-if="viewMode === 'grid'"
      class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
      <NuxtLink v-for="prop in filteredProperties" :key="prop.id" :to="`/properties/${prop.id}`"
        class="group relative flex flex-col rounded-2xl border border-slate-200/80 bg-white overflow-hidden hover:shadow-sm hover:border-emerald-500/30 transition-all duration-200 cursor-pointer">
        <!-- Card Image: Full-bleed (No outer padding or mt/px gaps) -->
        <div class="relative h-44 w-full overflow-hidden bg-slate-100 shrink-0">
          <img :src="prop.image" :alt="prop.name"
            class="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />

          <!-- Quick Actions: Edit & Delete using Reusable Button -->
          <div
            class="absolute top-2.5 right-2.5 flex items-center gap-1.5 opacity-90 group-hover:opacity-100 transition-opacity z-10">
            <Button variant="outline" size="icon-xs" :icon="Edit"
              class="h-7 w-7 rounded-lg bg-white/95 backdrop-blur-xs text-slate-600 hover:text-emerald-600 hover:bg-white border-none shadow-xs"
              @click.stop.prevent="openEditModal(prop)" aria-label="Edit Property" />
            <Button variant="outline" size="icon-xs" :icon="Trash2"
              class="h-7 w-7 rounded-lg bg-white/95 backdrop-blur-xs text-slate-600 hover:text-rose-600 hover:bg-white border-none shadow-xs"
              @click.stop.prevent="openDeleteModal(prop)" aria-label="Delete Property" />
          </div>
        </div>

        <!-- Card Body Content: Zero mt gap, neat internal padding -->
        <div class="p-3.5 flex-1 flex flex-col justify-between space-y-2">
          <!-- Row 1: Location & Price -->
          <div class="flex items-center justify-between text-xs">
            <div class="flex items-center gap-1 text-[11px] text-slate-500 font-medium truncate max-w-[60%]">
              <span class="text-slate-400">◎</span>
              <span class="truncate">{{ prop.location.split(',')[0] }}</span>
            </div>
            <div class="text-xs font-semibold text-slate-700">
              {{ prop.priceText }}
            </div>
          </div>

          <!-- Row 2: Property Title -->
          <h3 class="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition truncate">
            {{ prop.name }}
          </h3>

          <!-- Row 3: Units Count & Status Dot -->
          <div class="flex items-center justify-between text-xs text-slate-500">
            <div class="flex items-center gap-1.5 text-[11px] text-slate-500">
              <span class="text-slate-400">⊞</span>
              <span>{{ prop.unitsCount }} Units</span>
            </div>

            <!-- Status Dot + Text -->
            <div class="flex items-center gap-1 text-[11px] font-medium">
              <template v-if="prop.statusType === 'rent'">
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                <span class="text-emerald-600 font-semibold">Rent</span>
              </template>
              <template v-else-if="prop.statusType === 'due'">
                <span class="h-1.5 w-1.5 rounded-full bg-amber-500"></span>
                <span class="text-amber-600 font-semibold">Due</span>
              </template>
              <template v-else>
                <span class="h-1.5 w-1.5 rounded-full bg-rose-500"></span>
                <span class="text-rose-500 font-semibold">Empty</span>
              </template>
            </div>
          </div>

          <!-- Row 4: Tenants Footer -->
          <div class="pt-2 border-t border-slate-100 flex items-center justify-between">
            <span class="text-[11px] text-slate-500 font-medium">
              Tenants
            </span>

            <div class="flex -space-x-2 overflow-hidden items-center">
              <img v-for="(avatar, i) in prop.tenants.slice(0, 3)" :key="i" :src="avatar" alt="Tenant"
                class="inline-block h-6 w-6 rounded-full ring-2 ring-white object-cover" />
              <span v-if="prop.totalTenantsCount > 3"
                class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 ring-2 ring-white text-[9px] font-bold text-slate-600">
                +{{ prop.totalTenantsCount - 3 }}
              </span>
            </div>
          </div>
        </div>
      </NuxtLink>
    </div>

    <!-- Table View -->
    <div v-else class="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
      <div class="overflow-x-auto">
        <table class="w-full text-left text-xs">
          <thead
            class="border-b border-slate-200 bg-slate-50/70 text-slate-500 font-medium uppercase tracking-wider text-[11px]">
            <tr>
              <th class="px-4 py-3">Property Name</th>
              <th class="px-4 py-3">Location</th>
              <th class="px-4 py-3">Units</th>
              <th class="px-4 py-3">Price</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Tenants</th>
              <th class="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100">
            <tr v-for="prop in filteredProperties" :key="prop.id" class="hover:bg-slate-50/80 transition">
              <td class="px-4 py-3.5">
                <div class="flex items-center gap-3">
                  <div class="h-9 w-9 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <img :src="prop.image" class="h-full w-full object-cover" />
                  </div>
                  <NuxtLink :to="`/properties/${prop.id}`" class="font-bold text-slate-900 hover:text-emerald-600">
                    {{ prop.name }}
                  </NuxtLink>
                </div>
              </td>
              <td class="px-4 py-3.5 text-slate-600">{{ prop.location }}</td>
              <td class="px-4 py-3.5 font-semibold text-slate-800">{{ prop.unitsCount }} Units</td>
              <td class="px-4 py-3.5 font-bold text-slate-900">{{ prop.priceText }}</td>
              <td class="px-4 py-3.5">
                <span :class="[
                  'inline-flex items-center gap-1 text-[11px] font-semibold',
                  prop.statusType === 'rent' ? 'text-emerald-600' :
                    prop.statusType === 'due' ? 'text-amber-600' : 'text-rose-500'
                ]">
                  <span :class="[
                    'h-1.5 w-1.5 rounded-full',
                    prop.statusType === 'rent' ? 'bg-emerald-500' :
                      prop.statusType === 'due' ? 'bg-amber-500' : 'bg-rose-500'
                  ]"></span>
                  {{ prop.statusType === 'rent' ? 'Rent' : prop.statusType === 'due' ? 'Due' : 'Empty' }}
                </span>
              </td>
              <td class="px-4 py-3.5">
                <div class="flex -space-x-1.5 items-center">
                  <img v-for="(avatar, i) in prop.tenants.slice(0, 3)" :key="i" :src="avatar"
                    class="h-6 w-6 rounded-full ring-2 ring-white object-cover" />
                  <span v-if="prop.totalTenantsCount > 3"
                    class="h-6 w-6 rounded-full bg-slate-100 ring-2 ring-white text-[9px] font-bold flex items-center justify-center text-slate-600">
                    +{{ prop.totalTenantsCount - 3 }}
                  </span>
                </div>
              </td>
              <td class="px-4 py-3.5 text-right">
                <div class="flex items-center justify-end gap-1.5">
                  <Button variant="ghost" size="icon-sm" :icon="Edit"
                    class="text-slate-500 hover:text-emerald-600 hover:bg-emerald-50" @click="openEditModal(prop)"
                    aria-label="Edit Property" />
                  <Button variant="ghost" size="icon-sm" :icon="Trash2"
                    class="text-slate-500 hover:text-rose-600 hover:bg-rose-50" @click="openDeleteModal(prop)"
                    aria-label="Delete Property" />
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- ==================== ADD PROPERTY MODAL ==================== -->
    <div v-if="isAddModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs animate-in fade-in-0">
      <div
        class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl animate-in zoom-in-95 duration-150">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 class="text-sm font-bold text-slate-900">Add Property</h3>
          <button type="button" @click="isAddModalOpen = false"
            class="text-slate-400 hover:text-slate-600 cursor-pointer">
            ✕
          </button>
        </div>

        <form @submit.prevent="handleAddProperty" class="mt-4 space-y-3 text-xs">
          <div>
            <label class="block font-medium text-slate-700 mb-1">Property Name *</label>
            <input v-model="newForm.name" required type="text" placeholder="e.g. Whispering Pines Estate"
              class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">Location</label>
              <input v-model="newForm.location" type="text" placeholder="e.g. Tuol Kouk"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">Type</label>
              <AppSelect v-model="newForm.propertyType" :options="[
                { label: 'Apartment', value: 'Apartment' },
                { label: 'Condo', value: 'Condo' },
                { label: 'Villa', value: 'Villa' },
                { label: 'Commercial', value: 'Commercial' }
              ]" placeholder="Select type" size="sm" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">Price Text</label>
              <input v-model="newForm.priceText" type="text" placeholder="e.g. $280.0/Room"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">Units Count</label>
              <input v-model="newForm.unitsCount" type="number"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
          </div>

          <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <Button variant="outline" size="sm" @click="isAddModalOpen = false">
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" :loading="isSubmittingAdd" loading-text="Saving...">
              Save Property
            </Button>
          </div>
        </form>
      </div>
    </div>

    <!-- ==================== UPDATE / EDIT PROPERTY MODAL ==================== -->
    <div v-if="isEditModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs animate-in fade-in-0">
      <div
        class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl animate-in zoom-in-95 duration-150">
        <div class="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 class="text-sm font-bold text-slate-900">Update Property (កែប្រែអចលនទ្រព្យ)</h3>
            <p class="text-[11px] text-slate-400">ID: {{ editForm.id }}</p>
          </div>
          <button type="button" @click="isEditModalOpen = false"
            class="text-slate-400 hover:text-slate-600 cursor-pointer">
            ✕
          </button>
        </div>

        <form @submit.prevent="handleUpdateProperty" class="mt-4 space-y-3 text-xs">
          <div>
            <label class="block font-medium text-slate-700 mb-1">Property Name *</label>
            <input v-model="editForm.name" required type="text"
              class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">Location</label>
              <input v-model="editForm.location" type="text"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">Type</label>
              <AppSelect v-model="editForm.propertyType" :options="[
                { label: 'Apartment', value: 'Apartment' },
                { label: 'Condo', value: 'Condo' },
                { label: 'Villa', value: 'Villa' },
                { label: 'Commercial', value: 'Commercial' }
              ]" placeholder="Select type" size="sm" />
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block font-medium text-slate-700 mb-1">Price Text</label>
              <input v-model="editForm.priceText" type="text"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
            <div>
              <label class="block font-medium text-slate-700 mb-1">Units Count</label>
              <input v-model="editForm.unitsCount" type="number"
                class="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:border-emerald-500 focus:outline-none" />
            </div>
          </div>

          <div>
            <label class="block font-medium text-slate-700 mb-1">Rental Status</label>
            <AppSelect v-model="editForm.statusType" :options="[
              { label: 'Rent (ជួលរួច)', value: 'rent' },
              { label: 'Due (ជិតដល់ថ្ងៃ)', value: 'due' },
              { label: 'Empty (នៅទំនេរ)', value: 'empty' }
            ]" size="sm" />
          </div>

          <div class="pt-3 border-t border-slate-100 flex justify-end gap-2">
            <Button variant="outline" size="sm" @click="isEditModalOpen = false">
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" :loading="isSubmittingEdit" loading-text="Updating...">
              Update Changes
            </Button>
          </div>
        </form>
      </div>
    </div>

    <!-- ==================== DELETE CONFIRMATION DIALOG ==================== -->
    <div v-if="isDeleteModalOpen"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs animate-in fade-in-0">
      <div
        class="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl animate-in zoom-in-95 duration-150 text-center">
        <div class="mx-auto h-12 w-12 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-3">
          <AlertTriangle class="h-6 w-6" />
        </div>

        <h3 class="text-base font-bold text-slate-900">
          Delete Property?
        </h3>
        <p class="text-xs text-slate-500 mt-2">
          តើអ្នកពិតជាចង់លុបអចលនទ្រព្យ <span class="font-bold text-slate-800">"{{ propertyToDelete?.name }}"</span>
          នេះមែនទេ?
          សកម្មភាពនេះមិនអាចត្រឡប់វិញបានឡើយ។
        </p>

        <div class="mt-5 flex items-center justify-center gap-2">
          <Button variant="outline" size="sm" class="flex-1" @click="isDeleteModalOpen = false">
            Cancel
          </Button>
          <Button variant="destructive" size="sm" class="flex-1" :loading="isSubmittingDelete"
            loading-text="Deleting..." @click="handleConfirmDelete">
            Delete
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>
