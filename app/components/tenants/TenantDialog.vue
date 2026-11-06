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
import RoomSelect from '~/components/properties/RoomSelect.vue'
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

            <!-- Room Number (Reusable RoomSelect) -->
            <RoomSelect
              v-model="form.roomNumber"
              :property-name="form.propertyName"
              :is-edit="isEdit"
              :current-room-number="tenant?.roomNumber"
              @select="handleRoomSelect"
            />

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

