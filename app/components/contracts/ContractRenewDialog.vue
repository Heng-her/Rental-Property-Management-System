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
import Input from '~/components/ui/input/Input.vue'
import AppDatePicker from '~/components/ui/AppDatePicker.vue'
import { RefreshCw, Calendar, DollarSign, DoorOpen, User } from '@lucide/vue'

export interface ContractRenewTarget {
  id: string
  contractNumber: string
  tenantName: string
  roomNumber: string
  propertyName: string
  currentEndDate: string
  rentPrice: number
}

const props = withDefaults(
  defineProps<{
    open: boolean
    contract: ContractRenewTarget | null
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
  (e: 'renew', payload: { contractId: string; newEndDate: string; newRentPrice: number; monthsAdded: number }): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const selectedPeriod = ref<3 | 6 | 12 | 'custom'>(12)
const newEndDate = ref('')
const newRentPrice = ref(0)

function calculateNewEndDate(months: number) {
  if (!props.contract?.currentEndDate) return ''
  const current = new Date(props.contract.currentEndDate)
  const updated = new Date(current)
  updated.setMonth(updated.getMonth() + months)
  return updated.toISOString().split('T')[0] ?? ''
}

watch(
  () => [props.open, props.contract],
  ([newOpen]) => {
    if (newOpen && props.contract) {
      selectedPeriod.value = 12
      newEndDate.value = calculateNewEndDate(12)
      newRentPrice.value = props.contract.rentPrice
    }
  },
  { immediate: true }
)

function handlePeriodChange(months: 3 | 6 | 12) {
  selectedPeriod.value = months
  newEndDate.value = calculateNewEndDate(months)
}

function handleCustomDate() {
  selectedPeriod.value = 'custom'
}

function handleConfirm() {
  if (!props.contract || !newEndDate.value) return
  emit('renew', {
    contractId: props.contract.id,
    newEndDate: newEndDate.value,
    newRentPrice: Number(newRentPrice.value) || props.contract.rentPrice,
    monthsAdded: typeof selectedPeriod.value === 'number' ? selectedPeriod.value : 0
  })
  isOpen.value = false
}
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="max-w-md p-5 sm:p-6">
      <DialogHeader>
        <DialogTitle class="text-base font-bold text-slate-900">
          បន្តកិច្ចសន្យាជួល (Renew Lease Contract)
        </DialogTitle>
        <DialogDescription class="text-xs text-slate-500">
          ពន្យារកាលបរិច្ឆេទផុតកំណត់នៃកិច្ចសន្យា និងកែប្រែថ្លៃជួលថ្មីប្រសិនបើមាន។
        </DialogDescription>
      </DialogHeader>

      <div v-if="contract" class="space-y-4 py-2">
        <!-- Target Contract Info Card -->
        <div class="rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 space-y-2 text-xs">
          <div class="flex items-center justify-between font-bold text-slate-800">
            <span>{{ contract.contractNumber }}</span>
            <span class="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
              បន្ទប់ {{ contract.roomNumber }}
            </span>
          </div>
          <div class="text-slate-600 flex items-center gap-1.5">
            <User class="h-3.5 w-3.5 text-slate-400" />
            <span>អ្នកជួល៖ {{ contract.tenantName }}</span>
          </div>
          <div class="text-slate-600 flex items-center gap-1.5">
            <Calendar class="h-3.5 w-3.5 text-slate-400" />
            <span>ផុតកំណត់បច្ចុប្បន្ន៖ <strong class="text-rose-600">{{ contract.currentEndDate }}</strong></span>
          </div>
        </div>

        <!-- Extension Period Selector -->
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1.5">
            ជ្រើសរើសរយៈពេលបន្ត (Renewal Duration)
          </label>
          <div class="grid grid-cols-3 gap-2">
            <button type="button" :class="[
              'py-2 px-3 rounded-xl border text-xs font-semibold transition text-center',
              selectedPeriod === 3
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 hover:bg-slate-50 text-slate-700'
            ]" @click="handlePeriodChange(3)">
              + ៣ ខែ (3 Mo)
            </button>
            <button type="button" :class="[
              'py-2 px-3 rounded-xl border text-xs font-semibold transition text-center',
              selectedPeriod === 6
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 hover:bg-slate-50 text-slate-700'
            ]" @click="handlePeriodChange(6)">
              + ៦ ខែ (6 Mo)
            </button>
            <button type="button" :class="[
              'py-2 px-3 rounded-xl border text-xs font-semibold transition text-center',
              selectedPeriod === 12
                ? 'border-emerald-600 bg-emerald-50 text-emerald-800 ring-1 ring-emerald-500/20'
                : 'border-slate-200 hover:bg-slate-50 text-slate-700'
            ]" @click="handlePeriodChange(12)">
              + ១ ឆ្នាំ (1 Yr)
            </button>
          </div>
        </div>

        <!-- New End Date -->
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">
            កាលបរិច្ឆេទផុតកំណត់ថ្មី (New Expiration Date)
          </label>
          <AppDatePicker v-model="newEndDate" placeholder="ជ្រើសរើសថ្ងៃផុតកំណត់ថ្មី"
            @update:model-value="handleCustomDate" />
        </div>

        <!-- New Rent Price Adjustment -->
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">
            ថ្លៃជួលប្រចាំខែថ្មី (New Monthly Rent $)
          </label>
          <Input v-model.number="newRentPrice" type="number" min="0" step="5" placeholder="280" />
          <p class="text-[11px] text-slate-400 mt-1">
            * តម្លៃបច្ចុប្បន្នគឺ ${{ contract.rentPrice }}/ខែ។ អាចកែសម្រួលបើមានការប្រែប្រួលតម្លៃ។
          </p>
        </div>
      </div>

      <DialogFooter class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
        <Button type="button" variant="outline" size="sm" @click="isOpen = false">
          បោះបង់ (Cancel)
        </Button>
        <Button type="button" variant="primary" size="sm" :loading="loading" @click="handleConfirm">
          បញ្ជាក់ការបន្ត (Confirm Renewal)
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
