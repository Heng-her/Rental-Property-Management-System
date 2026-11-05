<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '~/components/ui/dialog'
import Button from '~/components/ui/button/Button.vue'
import AppSelect from '~/components/ui/AppSelect.vue'
import Input from '~/components/ui/input/Input.vue'
import AppDatePicker from '~/components/ui/AppDatePicker.vue'
import AppCombobox, { type ComboboxOption } from '~/components/ui/AppCombobox.vue'
import {
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  DollarSign,
  ShieldAlert,
  Building2,
  DoorOpen
} from '@lucide/vue'

export interface TenantFormData {
  id?: string
  name: string
  nameKh?: string
  phone: string
  email?: string
  gender: 'Male' | 'Female' | 'Other'
  address?: string
  propertyName: string
  roomNumber: string
  rentPrice: number
  depositAmount: number
  startDate: string
  endDate: string
  emergencyName?: string
  emergencyPhone?: string
  emergencyRelation?: string
  status: 'Active' | 'Expiring' | 'Expired' | 'Pending'
}

const props = withDefaults(
  defineProps<{
    open: boolean
    tenant?: TenantFormData | null
    loading?: boolean
  }>(),
  {
    open: false,
    tenant: null,
    loading: false
  }
)

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'save', payload: { data: TenantFormData; isEdit: boolean }): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const isEdit = computed(() => !!props.tenant?.id)

const defaultForm: TenantFormData = {
  name: '',
  nameKh: '',
  phone: '',
  email: '',
  gender: 'Male',
  address: '',
  propertyName: 'Whispering Pines Estate',
  roomNumber: 'A-101',
  rentPrice: 280,
  depositAmount: 280,
  startDate: '2026-01-01',
  endDate: '2026-12-31',
  emergencyName: '',
  emergencyPhone: '',
  emergencyRelation: 'បងប្អូន (Sibling)',
  status: 'Active'
}

const form = ref<TenantFormData>({ ...defaultForm })

function syncFormData() {
  if (props.tenant) {
    form.value = { ...props.tenant }
  } else {
    form.value = { ...defaultForm }
  }
}

interface PropertyRoomItem {
  property: string
  roomNumber: string
  floor: number
  type: string
  price: number
  status: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance'
  statusLabelKh: string
}

const PROPERTY_ROOMS: PropertyRoomItem[] = [
  // Whispering Pines Estate
  { property: 'Whispering Pines Estate', roomNumber: 'A-101', floor: 1, type: 'Studio', price: 280, status: 'Occupied', statusLabelKh: 'ជួលរួច' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-102', floor: 1, type: '1-Bedroom', price: 310, status: 'Occupied', statusLabelKh: 'ជួលរួច' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-103', floor: 1, type: 'Studio', price: 280, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-104', floor: 1, type: '1-Bedroom', price: 320, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-201', floor: 2, type: '2-Bedroom', price: 290, status: 'Occupied', statusLabelKh: 'ជួលរួច' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-202', floor: 2, type: 'Studio', price: 280, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-203', floor: 2, type: '1-Bedroom', price: 300, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-204', floor: 2, type: 'Studio', price: 260, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-301', floor: 3, type: '1-Bedroom', price: 270, status: 'Occupied', statusLabelKh: 'ជួលរួច' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-302', floor: 3, type: 'Studio', price: 270, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-303', floor: 3, type: 'Penthouse', price: 450, status: 'Available', statusLabelKh: 'ទំនេរ' },

  // Horizon Vista Estates
  { property: 'Horizon Vista Estates', roomNumber: 'B-101', floor: 1, type: 'Studio', price: 300, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-102', floor: 1, type: '1-Bedroom', price: 340, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-105', floor: 1, type: '2-Bedroom', price: 350, status: 'Occupied', statusLabelKh: 'ជួលរួច' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-201', floor: 2, type: 'Studio', price: 310, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-202', floor: 2, type: '1-Bedroom', price: 350, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-301', floor: 3, type: 'Penthouse', price: 420, status: 'Available', statusLabelKh: 'ទំនេរ' },

  // Rose Garden Apartments
  { property: 'Rose Garden Apartments', roomNumber: 'C-101', floor: 1, type: 'Studio', price: 220, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Rose Garden Apartments', roomNumber: 'C-102', floor: 1, type: '1-Bedroom', price: 250, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Rose Garden Apartments', roomNumber: 'C-201', floor: 2, type: 'Studio', price: 230, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Rose Garden Apartments', roomNumber: 'C-202', floor: 2, type: '2-Bedroom', price: 280, status: 'Available', statusLabelKh: 'ទំនេរ' }
]

const availableRoomOptions = computed<ComboboxOption[]>(() => {
  const filtered = PROPERTY_ROOMS.filter(
    (r) => !form.value.propertyName || r.property === form.value.propertyName
  )

  return filtered.map((r) => {
    let badgeVariant: ComboboxOption['badgeVariant'] = 'outline'
    if (r.status === 'Available') badgeVariant = 'outlineSuccess'
    else if (r.status === 'Reserved') badgeVariant = 'outlineWarning'
    else if (r.status === 'Maintenance') badgeVariant = 'outlineDestructive'

    // Disabled rule: ពេលបន្ទប់ណាដែលជួលរួចហើយ (Occupied) ត្រូវ disabled
    // លើកលែងតែករណីកំពុងកែប្រែ (Edit) អ្នកជួលដែលកំពុងស្នាក់នៅក្នុងបន្ទប់នោះស្រាប់
    const isOccupied = r.status === 'Occupied'
    const isCurrentTenantRoom = isEdit.value && form.value.roomNumber === r.roomNumber
    const isDisabled = isOccupied && !isCurrentTenantRoom

    return {
      label: `បន្ទប់ ${r.roomNumber}`,
      value: r.roomNumber,
      subtext: `ជាន់ទី ${r.floor} • ${r.type} • $${r.price}/ខែ`,
      badge: isOccupied ? 'ជួលរួច (Occupied)' : r.statusLabelKh,
      badgeVariant: isOccupied ? 'outline' : badgeVariant,
      disabled: isDisabled,
      meta: {
        price: r.price,
        floor: r.floor,
        type: r.type,
        property: r.property,
        isOccupied
      }
    }
  })
})

function handleRoomSelect(option: any) {
  form.value.roomNumber = String(option.value)
  if (option.meta?.price && (!isEdit.value || form.value.rentPrice === defaultForm.rentPrice)) {
    form.value.rentPrice = option.meta.price
    form.value.depositAmount = option.meta.price
  }
}

watch(
  () => [props.open, props.tenant],
  ([newOpen]) => {
    if (newOpen) {
      syncFormData()
    }
  },
  { immediate: true }
)

function handleSubmit() {
  if (!form.value.name.trim() || !form.value.phone.trim()) return

  emit('save', {
    data: {
      ...form.value,
      rentPrice: Number(form.value.rentPrice) || 0,
      depositAmount: Number(form.value.depositAmount) || 0
    },
    isEdit: isEdit.value
  })

  isOpen.value = false
}
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="max-w-2xl max-h-[90vh] overflow-y-auto p-5 sm:p-6">
      <DialogHeader>
        <DialogTitle class="text-lg font-bold text-slate-900 flex items-center gap-2">
          <User class="h-5 w-5 text-emerald-600" />
          <span>{{ isEdit ? 'កែប្រែព័ត៌មានអ្នកជួល (Edit Tenant)' : 'បន្ថែមអ្នកជួលថ្មី (Add New Tenant)' }}</span>
        </DialogTitle>
        <DialogDescription class="text-xs text-slate-500">
          សូមបំពេញព័ត៌មានលម្អិតរបស់អ្នកជួល កិច្ចសន្យា និងទំនាក់ទំនងពេលមានអាសន្នខាងក្រោម។
        </DialogDescription>
      </DialogHeader>

      <form @submit.prevent="handleSubmit" class="space-y-5 py-3">
        <!-- SECTION 1: PERSONAL INFORMATION -->
        <div class="space-y-3">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
            <User class="h-3.5 w-3.5 text-slate-400" />
            <span>ព័ត៌មានផ្ទាល់ខ្លួន (Personal Information)</span>
          </h4>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <!-- Full Name (Khmer & English) -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                ឈ្មោះពេញ (Full Name) <span class="text-rose-500">*</span>
              </label>
              <Input
                v-model="form.name"
                placeholder="ឧ. សុខ ចាន់ដារ៉ា (Sok Chandara)"
                required
              />
            </div>

            <!-- Phone Number -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                លេខទូរស័ព្ទ (Phone Number) <span class="text-rose-500">*</span>
              </label>
              <Input
                v-model="form.phone"
                type="tel"
                placeholder="012 345 678"
                required
              />
            </div>

            <!-- Gender -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">ភេទ (Gender)</label>
              <AppSelect
                v-model="form.gender"
                :options="[
                  { label: 'ប្រុស (Male)', value: 'Male' },
                  { label: 'ស្រី (Female)', value: 'Female' },
                  { label: 'ផ្សេងៗ (Other)', value: 'Other' }
                ]"
              />
            </div>

            <!-- Email -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">អ៊ីមែល (Email)</label>
              <Input
                v-model="form.email"
                type="email"
                placeholder="example@mail.com"
              />
            </div>
          </div>

          <!-- Permanent Address -->
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">អាសយដ្ឋានអចិន្ត្រៃយ៍ (Permanent Address)</label>
            <Input
              v-model="form.address"
              placeholder="ស្រុក/ខណ្ឌ, ខេត្ត/រាជធានី"
            />
          </div>
        </div>

        <!-- SECTION 2: ROOM & LEASE INFORMATION -->
        <div class="space-y-3 pt-2">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
            <Building2 class="h-3.5 w-3.5 text-slate-400" />
            <span>ព័ត៌មានបន្ទប់ និងកិច្ចសន្យា (Room & Lease Information)</span>
          </h4>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <!-- Property -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">អចលនទ្រព្យ (Property)</label>
              <AppSelect
                v-model="form.propertyName"
                :options="[
                  { label: 'Whispering Pines Estate', value: 'Whispering Pines Estate' },
                  { label: 'Horizon Vista Estates', value: 'Horizon Vista Estates' },
                  { label: 'Rose Garden Apartments', value: 'Rose Garden Apartments' }
                ]"
              />
            </div>

            <!-- Room Number -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                បន្ទប់ជួល (Room Number) <span class="text-rose-500">*</span>
              </label>
              <AppCombobox
                v-model="form.roomNumber"
                :options="availableRoomOptions"
                placeholder="ជ្រើសរើសបន្ទប់... (Select Room)"
                search-placeholder="វាយស្វែងរកលេខបន្ទប់, ជាន់, ឬតម្លៃ..."
                empty-text="រកមិនឃើញបន្ទប់នេះទេ (No room found)"
                :prefix-icon="DoorOpen"
                :allow-custom="true"
                custom-label-prefix="ប្រើបន្ទប់ថ្មី"
                @select="handleRoomSelect"
              />
            </div>

            <!-- Monthly Rent Price -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">ថ្លៃជួលប្រចាំខែ (Monthly Rent $)</label>
              <Input
                v-model.number="form.rentPrice"
                type="number"
                min="0"
                step="5"
                placeholder="280"
                required
              />
            </div>

            <!-- Deposit Amount -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">ប្រាក់កក់ធានា (Security Deposit $)</label>
              <Input
                v-model.number="form.depositAmount"
                type="number"
                min="0"
                step="5"
                placeholder="280"
              />
            </div>

            <!-- Lease Start Date -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">កាលបរិច្ឆេទចូលនៅ (Start Date)</label>
              <AppDatePicker
                v-model="form.startDate"
                placeholder="ជ្រើសរើសថ្ងៃចូលនៅ"
              />
            </div>

            <!-- Lease End Date -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">កាលបរិច្ឆេទផុតកិច្ចសន្យា (End Date)</label>
              <AppDatePicker
                v-model="form.endDate"
                placeholder="ជ្រើសរើសថ្ងៃផុតកំណត់"
              />
            </div>

            <!-- Status -->
            <div class="sm:col-span-2">
              <label class="block text-xs font-semibold text-slate-700 mb-1">ស្ថានភាពកិច្ចសន្យា (Lease Status)</label>
              <AppSelect
                v-model="form.status"
                :options="[
                  { label: 'កំពុងជួលសកម្ម (Active)', value: 'Active' },
                  { label: 'ជិតផុតកំណត់ (Expiring Soon)', value: 'Expiring' },
                  { label: 'ផុតកំណត់ / ចាកចេញ (Expired / Moved Out)', value: 'Expired' },
                  { label: 'រង់ចាំចូលនៅ (Pending)', value: 'Pending' }
                ]"
              />
            </div>
          </div>
        </div>

        <!-- SECTION 3: EMERGENCY CONTACT -->
        <div class="space-y-3 pt-2">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
            <ShieldAlert class="h-3.5 w-3.5 text-slate-400" />
            <span>អ្នកទំនាក់ទំនងពេលមានអាសន្ន (Emergency Contact)</span>
          </h4>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">ឈ្មោះអ្នកទាក់ទង (Name)</label>
              <Input
                v-model="form.emergencyName"
                placeholder="ឈ្មោះសាច់ញាតិ"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">លេខទូរស័ព្ទ (Phone)</label>
              <Input
                v-model="form.emergencyPhone"
                type="tel"
                placeholder="012 999 888"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">ទំនាក់ទំនងត្រូវជា (Relation)</label>
              <Input
                v-model="form.emergencyRelation"
                placeholder="ឪពុកម្តាយ / បងប្អូន"
              />
            </div>
          </div>
        </div>

        <DialogFooter class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            @click="isOpen = false"
          >
            បោះបង់ (Cancel)
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            :loading="loading"
          >
            {{ isEdit ? 'រក្សាទុកការកែប្រែ (Save Changes)' : 'បន្ថែមអ្នកជួល (Add Tenant)' }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>

