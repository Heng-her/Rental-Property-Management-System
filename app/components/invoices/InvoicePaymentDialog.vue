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
import AppSelect from '~/components/ui/AppSelect.vue'
import AppDatePicker from '~/components/ui/AppDatePicker.vue'
import type { Invoice, InvoicePaymentRecord } from '~/types/invoice'
import { CreditCard, DollarSign, CheckCircle2 } from '@lucide/vue'

const props = defineProps<{
  open: boolean
  invoice: Invoice | null
}>()

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'submit', payment: Omit<InvoicePaymentRecord, 'id'>): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const paymentAmount = ref<number>(0)
const paymentMethod = ref<'cash' | 'aba_khqr' | 'bank_transfer' | 'wing' | 'other'>('aba_khqr')
const paymentDate = ref<string>(new Date().toISOString().split('T')[0] ?? '')
const transactionRef = ref<string>('')
const note = ref<string>('')

// Reset / Initialize on invoice change
watch(
  () => props.invoice,
  (inv) => {
    if (inv) {
      paymentAmount.value = inv.outstandingAmount > 0 ? inv.outstandingAmount : inv.totalAmount
      paymentDate.value = new Date().toISOString().split('T')[0] ?? ''
      transactionRef.value = ''
      note.value = ''
    }
  },
  { immediate: true }
)

const methodOptions = [
  { label: 'ABA KHQR / Bakong Pay', value: 'aba_khqr' },
  { label: 'សាច់ប្រាក់សុទ្ធ (Cash)', value: 'cash' },
  { label: 'ផ្ទេរតាមធនាគារ (Bank Transfer)', value: 'bank_transfer' },
  { label: 'Wing Bank', value: 'wing' },
  { label: 'ផ្សេងៗ (Other)', value: 'other' }
]

function handleSubmit() {
  if (!props.invoice) return
  if (!paymentAmount.value || paymentAmount.value <= 0) {
    alert('សូមបញ្ចូលចំនួនទឹកប្រាក់បង់ដែលត្រឹមត្រូវ!')
    return
  }

  emit('submit', {
    invoiceId: props.invoice.id,
    paymentDate: paymentDate.value,
    amount: paymentAmount.value,
    paymentMethod: paymentMethod.value,
    transactionRef: transactionRef.value || undefined,
    note: note.value || undefined,
    recordedBy: 'Admin'
  })

  isOpen.value = false
}
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="sm:max-w-md rounded-2xl p-6 border border-slate-200 bg-white shadow-xl gap-0">
      <DialogHeader class="pb-3 border-b border-slate-100 text-left">
        <div class="flex items-center gap-2">
          <div class="p-2 rounded-xl bg-emerald-50 text-emerald-600">
            <CreditCard class="h-5 w-5" />
          </div>
          <div>
            <DialogTitle class="text-base font-bold text-slate-900">
              កត់ត្រាការបង់ប្រាក់ (Record Payment)
            </DialogTitle>
            <DialogDescription class="text-xs text-slate-500">
              វិក្កយបត្រ #{{ invoice?.invoiceNumber }} - បន្ទប់ {{ invoice?.roomNumber }}
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>

      <form v-if="invoice" class="space-y-4 pt-4" @submit.prevent="handleSubmit">
        <!-- Balance Info Card -->
        <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between text-xs">
          <div>
            <p class="text-slate-500">ទឹកប្រាក់សរុបវិក្កយបត្រ៖</p>
            <p class="font-mono font-bold text-slate-800 text-sm">${{ invoice.totalAmount.toFixed(2) }}</p>
          </div>
          <div class="text-right">
            <p class="text-slate-500">ប្រាក់នៅខ្វះ (Outstanding):</p>
            <p class="font-mono font-bold text-rose-600 text-sm">${{ invoice.outstandingAmount.toFixed(2) }}</p>
          </div>
        </div>

        <!-- Amount to Pay -->
        <div class="space-y-1">
          <label class="text-xs font-semibold text-slate-700 flex justify-between">
            <span>ចំនួនទឹកប្រាក់បង់ ($) <span class="text-rose-500">*</span></span>
            <button
              type="button"
              class="text-[11px] text-indigo-600 hover:underline font-normal"
              @click="paymentAmount = invoice.outstandingAmount"
            >
              បង់បង្គ្រប់ទាំងអស់ (${{ invoice.outstandingAmount.toFixed(2) }})
            </button>
          </label>
          <div class="relative">
            <DollarSign class="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <Input
              v-model.number="paymentAmount"
              type="number"
              step="any"
              min="0.01"
              :max="invoice.outstandingAmount"
              class="pl-9 h-10 font-mono font-bold text-slate-900 text-sm"
              placeholder="0.00"
              required
            />
          </div>
        </div>

        <!-- Payment Method -->
        <div class="space-y-1">
          <label class="text-xs font-semibold text-slate-700">
            វិធីសាស្ត្រទូទាត់ (Payment Method) <span class="text-rose-500">*</span>
          </label>
          <AppSelect
            v-model="paymentMethod"
            :options="methodOptions"
            placeholder="ជ្រើសរើសវិធីសាស្ត្រទូទាត់"
          />
        </div>

        <!-- Payment Date (Reka UI AppDatePicker) -->
        <div class="space-y-1">
          <label class="text-xs font-semibold text-slate-700">
            កាលបរិច្ឆេទបង់ប្រាក់ (Payment Date) <span class="text-rose-500">*</span>
          </label>
          <AppDatePicker
            v-model="paymentDate"
            placeholder="ជ្រើសរើសកាលបរិច្ឆេទបង់ប្រាក់"
            class="h-10 text-xs"
          />
        </div>

        <!-- Transaction Ref / Note -->
        <div class="space-y-1">
          <label class="text-xs font-semibold text-slate-700">
            លេខកូដប្រតិបត្តិការ (Transaction Ref / Remarks)
          </label>
          <Input
            v-model="transactionRef"
            type="text"
            placeholder="ឧ. ABA-TXN-9842104 หรือ កំណត់ចំណាំ"
            class="h-10 text-xs text-slate-900"
          />
        </div>

        <DialogFooter class="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <Button
            variant="outline"
            size="md"
            type="button"
            class="rounded-xl"
            @click="isOpen = false"
          >
            បោះបង់
          </Button>
          <Button
            variant="primary"
            size="md"
            type="submit"
            class="rounded-xl"
          >
            <CheckCircle2 class="h-4 w-4 mr-1.5" />
            បញ្ជាក់ការបង់ប្រាក់
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
