<script setup lang="ts">
import { computed } from 'vue'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '~/components/ui/dialog'
import Button from '~/components/ui/button/Button.vue'

const props = withDefaults(
  defineProps<{
    open: boolean
    roomNumber: string
    roomPrice: number
    electricUsage: number | string
    electricCost: number | string
    waterUsage: number | string
    waterCost: number | string
    loading?: boolean
  }>(),
  {
    open: false,
    roomNumber: '',
    roomPrice: 0,
    electricUsage: 0,
    electricCost: '0.00',
    waterUsage: 0,
    waterCost: '0.00',
    loading: false
  }
)

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'generate'): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const totalAmount = computed(() => {
  return (
    Number(props.roomPrice) +
    Number(props.electricCost || 0) +
    Number(props.waterCost || 0)
  ).toFixed(2)
})
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="sm:max-w-md rounded-2xl p-5 border border-slate-200 bg-white shadow-xl gap-0">
      <DialogHeader class="pb-3 border-b border-slate-100 text-left">
        <DialogTitle class="text-base font-bold text-slate-900">
          ចេញវិក្កយបត្រថ្មីសម្រាប់បន្ទប់ {{ roomNumber }}
        </DialogTitle>
        <DialogDescription class="text-xs sm:text-sm text-slate-500">
          ពិនិត្យមើលការគណនាថ្លៃជួល និងថ្លៃទឹកភ្លើងមុនចេញវិក្កយបត្រ
        </DialogDescription>
      </DialogHeader>

      <div class="space-y-2.5 text-sm pt-4">
        <div class="flex justify-between py-1.5 border-b border-slate-100">
          <span class="text-slate-600">ថ្លៃជួលបន្ទប់៖</span>
          <span class="font-bold text-slate-900">${{ roomPrice }}.00</span>
        </div>
        <div class="flex justify-between py-1.5 border-b border-slate-100">
          <span class="text-slate-600">ថ្លៃភ្លើង ({{ electricUsage }} kWh):</span>
          <span class="font-bold text-slate-900">${{ electricCost }}</span>
        </div>
        <div class="flex justify-between py-1.5 border-b border-slate-100">
          <span class="text-slate-600">ថ្លៃទឹក ({{ waterUsage }} m³):</span>
          <span class="font-bold text-slate-900">${{ waterCost }}</span>
        </div>
        <div class="flex justify-between py-2.5 text-base font-bold text-emerald-700 bg-emerald-50/70 rounded-xl px-3.5 mt-2.5">
          <span>សរុបត្រូវទូទាត់៖</span>
          <span>${{ totalAmount }}</span>
        </div>
      </div>

      <DialogFooter class="pt-4 border-t border-slate-100 mt-5 flex items-center justify-end gap-2.5">
        <Button
          variant="outline"
          size="md"
          class="h-10 px-4 text-sm font-semibold rounded-xl"
          type="button"
          @click="isOpen = false"
        >
          បិទ
        </Button>
        <Button
          variant="primary"
          size="md"
          class="h-10 px-5 text-sm font-semibold rounded-xl"
          type="button"
          :loading="loading"
          @click="emit('generate')"
        >
          បង្កើតវិក្កយបត្រ (Generate)
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

