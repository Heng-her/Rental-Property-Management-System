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
import Badge from '~/components/ui/badge/Badge.vue'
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '~/components/ui/dialog'
import PropertyDialog, { type PropertyItemData } from '~/components/properties/PropertyDialog.vue'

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

// ==================== PROPERTY FORM DIALOG (ADD & EDIT) ====================
const isPropertyDialogOpen = ref(false)
const isSubmittingProperty = ref(false)
const selectedProperty = ref<PropertyItem | null>(null)

function openAddModal() {
  selectedProperty.value = null
  isPropertyDialogOpen.value = true
}

function openEditModal(prop: PropertyItem) {
  selectedProperty.value = prop
  isPropertyDialogOpen.value = true
}

function handleSaveProperty(payload: { data: PropertyItemData; isEdit: boolean }) {
  isSubmittingProperty.value = true
  const { data, isEdit } = payload

  setTimeout(() => {
    if (isEdit && data.id) {
      const index = properties.value.findIndex(p => p.id === data.id)
      if (index !== -1) {
        const updated = properties.value[index]
        if (updated) {
          updated.name = data.name
          updated.location = data.location
          updated.priceText = data.priceText
          updated.unitsCount = Number(data.unitsCount) || 1
          updated.propertyType = data.propertyType
          if (data.statusType) updated.statusType = data.statusType
        }
      }
      showToast('បានធ្វើបច្ចុប្បន្នភាពព័ត៌មានអចលនទ្រព្យជោគជ័យ!')
    } else {
      properties.value.unshift({
        id: `prop-${Date.now().toString().slice(-4)}`,
        name: data.name,
        location: data.location || 'Phnom Penh',
        priceText: data.priceText || '$250.0/Room',
        unitsCount: Number(data.unitsCount) || 1,
        statusType: data.statusType || 'rent',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80',
        tenants: [],
        totalTenantsCount: 0,
        propertyType: data.propertyType
      })
      showToast('បានបង្កើតអចលនទ្រព្យថ្មីដោយជោគជ័យ!')
    }
    isSubmittingProperty.value = false
    isPropertyDialogOpen.value = false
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
          <Input
            v-model="searchQuery"
            type="text"
            placeholder="Search by Location"
            class="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 text-xs text-slate-800 placeholder-slate-400 focus-visible:border-emerald-500 shadow-2xs h-9"
          />
          <MapPin class="absolute left-3 top-2.5 h-4 w-4 text-slate-400 pointer-events-none" />
        </div>

        <!-- Add Property Button (Using Reusable Button) -->
        <Button variant="primary" size="sm" :icon="Plus" @click="openAddModal">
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
      <div class="flex items-center gap-1 text-slate-400">
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          :class="viewMode === 'grid' ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-50 hover:text-emerald-600' : 'text-slate-400 hover:text-slate-600'"
          title="Grid view"
          @click="viewMode = 'grid'"
        >
          <Grid class="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          :class="viewMode === 'table' ? 'text-emerald-600 bg-emerald-50 hover:bg-emerald-50 hover:text-emerald-600' : 'text-slate-400 hover:text-slate-600'"
          title="List view"
          @click="viewMode = 'table'"
        >
          <List class="h-4 w-4" />
        </Button>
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

            <!-- Status Badge using Reusable Badge -->
            <Badge
              :variant="prop.statusType === 'rent' ? 'outlineSuccess' : prop.statusType === 'due' ? 'outlineWarning' : 'outlineDestructive'"
              class="gap-1 text-[10px] py-0 px-2 font-semibold"
            >
              <span
                :class="[
                  'h-1.5 w-1.5 rounded-full',
                  prop.statusType === 'rent' ? 'bg-emerald-500' :
                    prop.statusType === 'due' ? 'bg-amber-500' : 'bg-rose-500'
                ]"
              />
              {{ prop.statusType === 'rent' ? 'Rent' : prop.statusType === 'due' ? 'Due' : 'Empty' }}
            </Badge>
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

    <!-- Table View using Reusable Table Component -->
    <div v-else class="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
      <div class="overflow-x-auto">
        <Table>
          <TableHeader class="bg-slate-50/70">
            <TableRow class="border-b border-slate-200">
              <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">Property Name</TableHead>
              <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">Location</TableHead>
              <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">Units</TableHead>
              <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">Price</TableHead>
              <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">Status</TableHead>
              <TableHead class="text-[11px] font-medium uppercase tracking-wider text-slate-500">Tenants</TableHead>
              <TableHead class="text-right text-[11px] font-medium uppercase tracking-wider text-slate-500">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="prop in filteredProperties" :key="prop.id" class="hover:bg-slate-50/80 transition">
              <TableCell class="py-3.5">
                <div class="flex items-center gap-3">
                  <div class="h-9 w-9 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                    <img :src="prop.image" class="h-full w-full object-cover" />
                  </div>
                  <NuxtLink :to="`/properties/${prop.id}`" class="font-bold text-slate-900 hover:text-emerald-600">
                    {{ prop.name }}
                  </NuxtLink>
                </div>
              </TableCell>
              <TableCell class="text-slate-600">{{ prop.location }}</TableCell>
              <TableCell class="font-semibold text-slate-800">{{ prop.unitsCount }} Units</TableCell>
              <TableCell class="font-bold text-slate-900">{{ prop.priceText }}</TableCell>
              <TableCell>
                <Badge
                  :variant="prop.statusType === 'rent' ? 'outlineSuccess' : prop.statusType === 'due' ? 'outlineWarning' : 'outlineDestructive'"
                  class="gap-1 font-semibold text-[11px] py-0 px-2"
                >
                  <span
                    :class="[
                      'h-1.5 w-1.5 rounded-full',
                      prop.statusType === 'rent' ? 'bg-emerald-500' :
                        prop.statusType === 'due' ? 'bg-amber-500' : 'bg-rose-500'
                    ]"
                  />
                  {{ prop.statusType === 'rent' ? 'Rent' : prop.statusType === 'due' ? 'Due' : 'Empty' }}
                </Badge>
              </TableCell>
              <TableCell>
                <div class="flex -space-x-1.5 items-center">
                  <img v-for="(avatar, i) in prop.tenants.slice(0, 3)" :key="i" :src="avatar"
                    class="h-6 w-6 rounded-full ring-2 ring-white object-cover" />
                  <span v-if="prop.totalTenantsCount > 3"
                    class="h-6 w-6 rounded-full bg-slate-100 ring-2 ring-white text-[9px] font-bold flex items-center justify-center text-slate-600">
                    +{{ prop.totalTenantsCount - 3 }}
                  </span>
                </div>
              </TableCell>
              <TableCell class="text-right">
                <div class="flex items-center justify-end gap-1.5">
                  <Button variant="ghost" size="icon-sm" :icon="Edit"
                    class="text-slate-500 hover:text-emerald-600 hover:bg-emerald-50" @click="openEditModal(prop)"
                    aria-label="Edit Property" />
                  <Button variant="ghost" size="icon-sm" :icon="Trash2"
                    class="text-slate-500 hover:text-rose-600 hover:bg-rose-50" @click="openDeleteModal(prop)"
                    aria-label="Delete Property" />
                </div>
              </TableCell>
            </TableRow>
            <TableEmpty v-if="filteredProperties.length === 0" :colspan="7">
              គ្មានទិន្នន័យអចលនទ្រព្យឡើយ
            </TableEmpty>
          </TableBody>
        </Table>
      </div>
    </div>

    <!-- ==================== PROPERTY FORM DIALOG (ADD & EDIT) ==================== -->
    <PropertyDialog
      v-model:open="isPropertyDialogOpen"
      :property="selectedProperty"
      :loading="isSubmittingProperty"
      @save="handleSaveProperty"
    />

    <!-- ==================== DELETE CONFIRMATION DIALOG ==================== -->
    <Dialog v-model:open="isDeleteModalOpen">
      <DialogContent class="sm:max-w-sm rounded-2xl p-5 border border-slate-200 bg-white shadow-xl text-center gap-0">
        <div class="mx-auto h-11 w-11 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-2.5">
          <AlertTriangle class="h-5 w-5" />
        </div>

        <DialogHeader class="text-center">
          <DialogTitle class="text-base font-bold text-slate-900">
            Delete Property?
          </DialogTitle>
          <DialogDescription class="text-xs text-slate-500 mt-1.5 leading-relaxed">
            តើអ្នកពិតជាចង់លុបអចលនទ្រព្យ <span class="font-bold text-slate-800">"{{ propertyToDelete?.name }}"</span>
            នេះមែនទេ?
            សកម្មភាពនេះមិនអាចត្រឡប់វិញបានឡើយ។
          </DialogDescription>
        </DialogHeader>

        <DialogFooter class="mt-4 flex sm:flex-row items-center justify-center gap-2">
          <Button variant="outline" size="sm" class="flex-1" type="button" @click="isDeleteModalOpen = false">
            Cancel
          </Button>
          <Button variant="destructive" size="sm" class="flex-1" :loading="isSubmittingDelete"
            loading-text="Deleting..." @click="handleConfirmDelete">
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  </div>
</template>
