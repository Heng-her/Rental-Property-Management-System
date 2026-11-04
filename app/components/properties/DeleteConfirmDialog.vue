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
import { AlertTriangle } from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'

const props = withDefaults(
  defineProps<{
    open: boolean
    title?: string
    description?: string
    itemName?: string
    confirmText?: string
    cancelText?: string
    loading?: boolean
  }>(),
  {
    open: false,
    title: 'Delete Item?',
    description: '',
    itemName: '',
    confirmText: 'Delete',
    cancelText: 'Cancel',
    loading: false
  }
)

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'confirm'): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="sm:max-w-sm rounded-2xl p-5 border border-slate-200 bg-white shadow-xl text-center gap-0">
      <div class="mx-auto h-11 w-11 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 mb-2.5">
        <AlertTriangle class="h-5 w-5" />
      </div>

      <DialogHeader class="text-center">
        <DialogTitle class="text-base sm:text-lg font-bold text-slate-900">
          {{ title }}
        </DialogTitle>
        <DialogDescription class="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
          <slot>
            {{ description }}
            <span v-if="itemName" class="font-bold text-slate-800">"{{ itemName }}"</span>
          </slot>
        </DialogDescription>
      </DialogHeader>

      <DialogFooter class="mt-5 flex flex-row items-center justify-center gap-2.5">
        <Button
          variant="outline"
          size="md"
          class="flex-1 h-10 text-sm font-semibold rounded-xl"
          type="button"
          @click="isOpen = false"
        >
          {{ cancelText }}
        </Button>
        <Button
          variant="destructive"
          size="md"
          class="flex-1 h-10 text-sm font-semibold rounded-xl"
          :loading="loading"
          @click="emit('confirm')"
        >
          {{ confirmText }}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
