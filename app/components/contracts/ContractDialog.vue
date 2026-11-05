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
  FileText,
  User,
  Building2,
  DoorOpen,
  Calendar,
  DollarSign,
  ShieldCheck,
  Clock
} from '@lucide/vue'

export interface ContractFormData {
  id?: string
  contractNumber: string
  tenantName: string
  tenantPhone: string
  propertyName: string
  roomNumber: string
  startDate: string
  endDate: string
  rentPrice: number
  depositAmount: number
  depositStatus: 'Holding' | 'Refunded' | 'Deducted'
  paymentDueDay: number
  status: 'Active' | 'Expiring' | 'Expired' | 'Terminated' | 'Pending'
  note?: string
}

const props = withDefaults(
  defineProps<{
    open: boolean
    contract?: ContractFormData | null
    loading?: boolean
  }>(),
  {
    open: false,
    contract: null,
    loading: false
  }
)

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'save', payload: { data: ContractFormData; isEdit: boolean }): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const isEdit = computed(() => !!props.contract?.id)

const defaultForm: ContractFormData = {
  contractNumber: `CTR-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`,
  tenantName: '',
  tenantPhone: '',
  propertyName: 'Whispering Pines Estate',
  roomNumber: 'A-103',
  startDate: new Date().toISOString().split('T')[0] ?? '2026-01-01',
  endDate: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0] ?? '2027-01-01',
  rentPrice: 280,
  depositAmount: 280,
  depositStatus: 'Holding',
  paymentDueDay: 5,
  status: 'Active',
  note: ''
}

const form = ref<ContractFormData>({ ...defaultForm })

// Room list options per property
const PROPERTY_ROOMS = [
  { property: 'Whispering Pines Estate', roomNumber: 'A-101', floor: 1, type: 'Studio', price: 280, status: 'Occupied' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-102', floor: 1, type: '1-Bedroom', price: 310, status: 'Occupied' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-103', floor: 1, type: 'Studio', price: 280, status: 'Available' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-104', floor: 1, type: '1-Bedroom', price: 320, status: 'Available' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-201', floor: 2, type: '2-Bedroom', price: 290, status: 'Occupied' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-202', floor: 2, type: 'Studio', price: 280, status: 'Available' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-203', floor: 2, type: '1-Bedroom', price: 300, status: 'Available' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-301', floor: 3, type: '1-Bedroom', price: 270, status: 'Occupied' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-101', floor: 1, type: 'Studio', price: 300, status: 'Available' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-102', floor: 1, type: '1-Bedroom', price: 340, status: 'Available' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-105', floor: 1, type: '2-Bedroom', price: 350, status: 'Occupied' },
  { property: 'Rose Garden Apartments', roomNumber: 'C-101', floor: 1, type: 'Studio', price: 220, status: 'Available' },
  { property: 'Rose Garden Apartments', roomNumber: 'C-102', floor: 1, type: '1-Bedroom', price: 250, status: 'Available' }
]

const availableRoomOptions = computed<ComboboxOption[]>(() => {
  const filtered = PROPERTY_ROOMS.filter(
    (r) => !form.value.propertyName || r.property === form.value.propertyName
  )

  return filtered.map((r) => {
    const isOccupied = r.status === 'Occupied'
    const isCurrentContractRoom = isEdit.value && form.value.roomNumber === r.roomNumber
    const isDisabled = isOccupied && !isCurrentContractRoom

    return {
      label: `បន្ទប់ ${r.roomNumber}`,
      value: r.roomNumber,
      subtext: `ជាន់ទី ${r.floor} • ${r.type} • $${r.price}/ខែ`,
      badge: isOccupied ? 'ជួលរួច (Occupied)' : 'ទំនេរ (Available)',
      badgeVariant: isOccupied ? 'outline' : 'outlineSuccess',
      disabled: isDisabled,
      meta: { price: r.price, floor: r.floor, type: r.type, isOccupied }
    }
  })
})

// Existing Tenants Quick Suggestion
const TENANT_SUGGESTIONS = [
  { name: 'សុខ ចាន់ដារ៉ា (Sok Chandara)', phone: '012 889 977' },
  { name: 'គង់ ពិសិដ្ឋ (Kong Piseth)', phone: '098 776 543' },
  { name: 'ម៉េង ស្រីពៅ (Meng Sreypov)', phone: '087 654 321' },
  { name: 'អ៊ុំ សារ៉ាត (Oum Sarath)', phone: '070 556 677' },
  { name: 'ចេង លីណា (Cheng Lina)', phone: '096 332 211' },
  { name: 'វ៉ាន់ ធារ៉ា (Vann Theara)', phone: '011 223 344' }
]

const tenantOptions = computed<ComboboxOption[]>(() => {
  return TENANT_SUGGESTIONS.map((t) => ({
    label: t.name,
    value: t.name,
    subtext: t.phone,
    meta: { phone: t.phone }
  }))
})

function syncFormData() {
  if (props.contract) {
    form.value = { ...props.contract }
  } else {
    form.value = {
      ...defaultForm,
      contractNumber: `CTR-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`
    }
  }
}

watch(
  () => [props.open, props.contract],
  ([newOpen]) => {
    if (newOpen) {
      syncFormData()
    }
  },
  { immediate: true }
)

function handleRoomSelect(option: any) {
  form.value.roomNumber = String(option.value)
  if (option.meta?.price && (!isEdit.value || form.value.rentPrice === defaultForm.rentPrice)) {
    form.value.rentPrice = option.meta.price
    form.value.depositAmount = option.meta.price
  }
}

function handleTenantSelect(option: any) {
  form.value.tenantName = String(option.value)
  if (option.meta?.phone) {
    form.value.tenantPhone = option.meta.phone
  }
}

// Quick duration buttons (6 Months, 1 Year, 2 Years)
function setDuration(months: number) {
  if (!form.value.startDate) return
  const start = new Date(form.value.startDate)
  const end = new Date(start)
  end.setMonth(end.getMonth() + months)
  form.value.endDate = end.toISOString().split('T')[0] ?? ''
}

function handleSubmit() {
  if (!form.value.tenantName.trim() || !form.value.roomNumber.trim()) return

  emit('save', {
    data: {
      ...form.value,
      rentPrice: Number(form.value.rentPrice) || 0,
      depositAmount: Number(form.value.depositAmount) || 0,
      paymentDueDay: Number(form.value.paymentDueDay) || 5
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
          <FileText class="h-5 w-5 text-emerald-600" />
          <span>{{ isEdit ? 'កែប្រែកិច្ចសន្យាជួល (Edit Contract)' : 'បង្កើតកិច្ចសន្យាជួលថ្មី (Create New Contract)' }}</span>
        </DialogTitle>
        <DialogDescription class="text-xs text-slate-500">
          សូមបំពេញព័ត៌មានលម្អិតនៃកិច្ចសន្យា បន្ទប់ជួល អ្នកជួល និងលក្ខខណ្ឌហិរញ្ញវត្ថុខាងក្រោម។
        </DialogDescription>
      </DialogHeader>

      <form @submit.prevent="handleSubmit" class="space-y-5 py-3">
        <!-- SECTION 1: CONTRACT IDENTIFIER & PROPERTY/ROOM -->
        <div class="space-y-3">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
            <Building2 class="h-3.5 w-3.5 text-slate-400" />
            <span>ព័ត៌មានអចលនទ្រព្យ និងបន្ទប់ (Property & Room)</span>
          </h4>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <!-- Contract Number -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                លេខកិច្ចសន្យា (Contract #) <span class="text-rose-500">*</span>
              </label>
              <Input
                v-model="form.contractNumber"
                placeholder="CTR-2026-001"
                required
              />
            </div>

            <!-- Property -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                អចលនទ្រព្យ (Property) <span class="text-rose-500">*</span>
              </label>
              <AppSelect
                v-model="form.propertyName"
                :options="[
                  { label: 'Whispering Pines Estate', value: 'Whispering Pines Estate' },
                  { label: 'Horizon Vista Estates', value: 'Horizon Vista Estates' },
                  { label: 'Rose Garden Apartments', value: 'Rose Garden Apartments' }
                ]"
              />
            </div>

            <!-- Room Selector with Combobox -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                បន្ទប់ជួល (Room Number) <span class="text-rose-500">*</span>
              </label>
              <AppCombobox
                v-model="form.roomNumber"
                :options="availableRoomOptions"
                placeholder="ជ្រើសរើសបន្ទប់..."
                search-placeholder="ស្វែងរកបន្ទប់..."
                :prefix-icon="DoorOpen"
                :allow-custom="true"
                custom-label-prefix="ប្រើបន្ទប់"
                @select="handleRoomSelect"
              />
            </div>
          </div>
        </div>

        <!-- SECTION 2: TENANT INFORMATION -->
        <div class="space-y-3 pt-2">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
            <User class="h-3.5 w-3.5 text-slate-400" />
            <span>ព័ត៌មានអ្នកជួល (Tenant Information)</span>
          </h4>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <!-- Tenant Name (Combobox with quick suggestions or custom type) -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                ឈ្មោះអ្នកជួល (Tenant Name) <span class="text-rose-500">*</span>
              </label>
              <AppCombobox
                v-model="form.tenantName"
                :options="tenantOptions"
                placeholder="ជ្រើសរើស ឬវាយឈ្មោះអ្នកជួល..."
                search-placeholder="ស្វែងរកឈ្មោះអ្នកជួល..."
                :prefix-icon="User"
                :allow-custom="true"
                custom-label-prefix="ប្រើឈ្មោះថ្មី"
                @select="handleTenantSelect"
              />
            </div>

            <!-- Tenant Phone -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                លេខទូរស័ព្ទ (Phone Number) <span class="text-rose-500">*</span>
              </label>
              <Input
                v-model="form.tenantPhone"
                type="tel"
                placeholder="012 345 678"
                required
              />
            </div>
          </div>
        </div>

        <!-- SECTION 3: LEASE DURATION & DATES -->
        <div class="space-y-3 pt-2">
          <div class="flex items-center justify-between border-b border-slate-100 pb-1.5">
            <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar class="h-3.5 w-3.5 text-slate-400" />
              <span>រយៈពេល និងកាលបរិច្ឆេទ (Lease Period)</span>
            </h4>

            <!-- Quick Duration Buttons -->
            <div class="flex items-center gap-1 text-[11px]">
              <span class="text-slate-400 mr-1 hidden sm:inline">កំណត់រហ័ស៖</span>
              <button
                type="button"
                class="px-2 py-0.5 rounded border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 transition"
                @click="setDuration(6)"
              >
                ៦ ខែ
              </button>
              <button
                type="button"
                class="px-2 py-0.5 rounded border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 transition"
                @click="setDuration(12)"
              >
                ១ ឆ្នាំ
              </button>
              <button
                type="button"
                class="px-2 py-0.5 rounded border border-slate-200 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 transition"
                @click="setDuration(24)"
              >
                ២ ឆ្នាំ
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <!-- Start Date -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                ថ្ងៃចូលនៅ (Start Date) <span class="text-rose-500">*</span>
              </label>
              <AppDatePicker
                v-model="form.startDate"
                placeholder="ជ្រើសរើសថ្ងៃចូលនៅ"
              />
            </div>

            <!-- End Date -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                ថ្ងៃផុតកំណត់ (End Date) <span class="text-rose-500">*</span>
              </label>
              <AppDatePicker
                v-model="form.endDate"
                placeholder="ជ្រើសរើសថ្ងៃផុតកំណត់"
              />
            </div>

            <!-- Payment Due Day -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                ថ្ងៃត្រូវបង់ប្រាក់ប្រចាំខែ (Due Day)
              </label>
              <Input
                v-model.number="form.paymentDueDay"
                type="number"
                min="1"
                max="31"
                placeholder="5"
              />
            </div>
          </div>
        </div>

        <!-- SECTION 4: FINANCIAL & SECURITY DEPOSIT -->
        <div class="space-y-3 pt-2">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
            <DollarSign class="h-3.5 w-3.5 text-slate-400" />
            <span>លក្ខខណ្ឌហិរញ្ញវត្ថុ និងប្រាក់កក់ (Financial Terms)</span>
          </h4>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <!-- Monthly Rent Price -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                ថ្លៃជួលប្រចាំខែ (Rent Price $) <span class="text-rose-500">*</span>
              </label>
              <Input
                v-model.number="form.rentPrice"
                type="number"
                min="0"
                step="5"
                placeholder="280"
                required
              />
            </div>

            <!-- Security Deposit -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                ប្រាក់កក់ធានា (Security Deposit $)
              </label>
              <Input
                v-model.number="form.depositAmount"
                type="number"
                min="0"
                step="5"
                placeholder="280"
              />
            </div>

            <!-- Deposit Status -->
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">
                ស្ថានភាពប្រាក់កក់ (Deposit Status)
              </label>
              <AppSelect
                v-model="form.depositStatus"
                :options="[
                  { label: 'កំពុងកាន់កាប់ (Holding)', value: 'Holding' },
                  { label: 'បានសងត្រឡប់ (Refunded)', value: 'Refunded' },
                  { label: 'កាត់កងការខូចខាត (Deducted)', value: 'Deducted' }
                ]"
              />
            </div>
          </div>
        </div>

        <!-- SECTION 5: CONTRACT STATUS & NOTES -->
        <div class="space-y-3 pt-2">
          <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-100 pb-1.5">
            <ShieldCheck class="h-3.5 w-3.5 text-slate-400" />
            <span>ស្ថានភាព និងកំណត់សម្គាល់ (Status & Notes)</span>
          </h4>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">ស្ថានភាពកិច្ចសន្យា (Contract Status)</label>
              <AppSelect
                v-model="form.status"
                :options="[
                  { label: 'កំពុងសកម្ម (Active)', value: 'Active' },
                  { label: 'ជិតផុតកំណត់ (Expiring Soon)', value: 'Expiring' },
                  { label: 'ផុតកំណត់ (Expired)', value: 'Expired' },
                  { label: 'បញ្ចប់មុនកំណត់ (Terminated)', value: 'Terminated' },
                  { label: 'រង់ចាំចូលនៅ (Pending)', value: 'Pending' }
                ]"
              />
            </div>

            <div>
              <label class="block text-xs font-semibold text-slate-700 mb-1">កំណត់សម្គាល់បន្ថែម (Notes)</label>
              <Input
                v-model="form.note"
                placeholder="លក្ខខណ្ឌពិសេស ឬកត់សម្គាល់..."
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
            {{ isEdit ? 'រក្សាទុកការកែប្រែ (Save Changes)' : 'បង្កើតកិច្ចសន្យា (Create Contract)' }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>

