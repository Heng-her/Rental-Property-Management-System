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
import AppSelect from '~/components/ui/AppSelect.vue'
import { AlertCircle, User, DoorOpen, Calendar, DollarSign } from '@lucide/vue'

export interface ContractTerminateTarget {
  id: string
  contractNumber: string
  tenantName: string
  roomNumber: string
  propertyName: string
  depositAmount: number
}

const props = withDefaults(
  defineProps<{
    open: boolean
    contract: ContractTerminateTarget | null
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
  (e: 'terminate', payload: {
    contractId: string
    terminationDate: string
    deductionAmount: number
    refundAmount: number
    reason: string
    notes?: string
  }): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const terminationDate = ref(new Date().toISOString().split('T')[0] ?? '')
const deductionAmount = ref(0)
const reason = ref('Lease Expired (ផុតកិច្ចសន្យា)')
const notes = ref('')

const originalDeposit = computed(() => props.contract?.depositAmount || 0)
const refundAmount = computed(() => {
  const result = originalDeposit.value - (Number(deductionAmount.value) || 0)
  return result > 0 ? result : 0
})

watch(
  () => [props.open, props.contract],
  ([newOpen]) => {
    if (newOpen) {
      terminationDate.value = new Date().toISOString().split('T')[0] ?? ''
      deductionAmount.value = 0
      reason.value = 'Lease Expired (ផុតកិច្ចសន្យា)'
      notes.value = ''
    }
  },
  { immediate: true }
)

function handleConfirm() {
  if (!props.contract || !terminationDate.value) return

  emit('terminate', {
    contractId: props.contract.id,
    terminationDate: terminationDate.value,
    deductionAmount: Number(deductionAmount.value) || 0,
    refundAmount: refundAmount.value,
    reason: reason.value,
    notes: notes.value
  })

  isOpen.value = false
}
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="max-w-md p-5 sm:p-6">
      <DialogHeader>
        <DialogTitle class="text-base font-bold text-slate-900 text-center sm:text-left">
          បញ្ចប់កិច្ចសន្យាជួល (Terminate Lease)
        </DialogTitle>
        <DialogDescription class="text-xs text-slate-500 text-center sm:text-left">
          ដំណើរការចាកចេញរបស់អ្នកជួល គណនាប្រាក់កក់ត្រូវសងត្រឡប់ និងកំណត់បន្ទប់ជាទំនេរឡើងវិញ។
        </DialogDescription>
      </DialogHeader>

      <div v-if="contract" class="space-y-4 py-2">
        <!-- Target Info -->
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
            <DollarSign class="h-3.5 w-3.5 text-slate-400" />
            <span>ប្រាក់កក់ដើម៖ <strong class="text-slate-800">${{ contract.depositAmount }}</strong></span>
          </div>
        </div>

        <!-- Termination Date -->
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">
            កាលបរិច្ឆេទចាកចេញជាក់ស្តែង (Actual Move-out Date)
          </label>
          <AppDatePicker v-model="terminationDate" placeholder="ជ្រើសរើសថ្ងៃចាកចេញ" />
        </div>

        <!-- Termination Reason -->
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">
            មូលហេតុនៃការបញ្ចប់ (Reason)
          </label>
          <AppSelect v-model="reason" :options="[
            { label: 'ផុតកិច្ចសន្យាធម្មតា (Lease Expired)', value: 'Lease Expired' },
            { label: 'អ្នកជួលស្នើសុំចាកចេញមុន (Tenant Requested Early Exit)', value: 'Tenant Early Exit' },
            { label: 'ការផ្លាស់ប្តូរការងារ/ទីលំនៅ (Relocation)', value: 'Relocation' },
            { label: 'បំពានលក្ខខណ្ឌកិច្ចសន្យា (Lease Violation)', value: 'Violation' },
            { label: 'ផ្សេងៗ (Other)', value: 'Other' }
          ]" />
        </div>

        <!-- Deposit Settlement Calculation -->
        <div class="rounded-xl border border-amber-200/70 bg-amber-50/40 p-3.5 space-y-3">
          <h5 class="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <DollarSign class="h-3.5 w-3.5 text-amber-600" />
            <span>ការទូទាត់ប្រាក់កក់ (Deposit Settlement)</span>
          </h5>

          <div class="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label class="block font-medium text-slate-600 mb-1">
                កាត់កងការខូចខាត ($)
              </label>
              <Input v-model.number="deductionAmount" type="number" min="0" step="5" placeholder="0" class="bg-white" />
            </div>

            <div>
              <label class="block font-medium text-slate-600 mb-1">
                ប្រាក់កក់ត្រូវសង ($)
              </label>
              <div
                class="h-9.5 px-3 py-2 bg-emerald-50 text-emerald-800 font-bold text-sm rounded-xl border border-emerald-200 flex items-center justify-between">
                <span>${{ refundAmount }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Notes -->
        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">កំណត់សម្គាល់ពេលចាកចេញ</label>
          <Input v-model="notes" placeholder="ស្ថានភាពបន្ទប់ និងឧបករណ៍សម្ភារ..." />
        </div>
      </div>

      <DialogFooter class="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
        <Button type="button" variant="outline" size="sm" @click="isOpen = false">
          បោះបង់ (Cancel)
        </Button>
        <Button type="button" variant="destructive" size="sm" :loading="loading" @click="handleConfirm">
          បញ្ជាក់ការបញ្ចប់កិច្ចសន្យា
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
