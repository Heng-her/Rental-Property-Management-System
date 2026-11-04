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

export interface PropertyEditFormData {
  id?: string
  name: string
  address: string
  ownerName: string
  ownerPhone: string
  floorsCount?: number
}

const props = withDefaults(
  defineProps<{
    open: boolean
    property?: PropertyEditFormData | null
    loading?: boolean
  }>(),
  {
    open: false,
    property: null,
    loading: false
  }
)

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'save', data: PropertyEditFormData): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const form = ref<PropertyEditFormData>({
  name: '',
  address: '',
  ownerName: '',
  ownerPhone: '',
  floorsCount: 4
})

function syncData() {
  if (props.property) {
    form.value = {
      id: props.property.id,
      name: props.property.name || '',
      address: props.property.address || '',
      ownerName: props.property.ownerName || '',
      ownerPhone: props.property.ownerPhone || '',
      floorsCount: Number(props.property.floorsCount) || 1
    }
  } else {
    form.value = {
      name: '',
      address: '',
      ownerName: '',
      ownerPhone: '',
      floorsCount: 4
    }
  }
}

watch(
  () => [props.open, props.property],
  ([newOpen]) => {
    if (newOpen) {
      syncData()
    }
  },
  { immediate: true }
)

function handleSubmit() {
  if (!form.value.name.trim()) return

  emit('save', {
    ...form.value,
    floorsCount: Number(form.value.floorsCount) || 1
  })
}
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="sm:max-w-md rounded-2xl p-5 border border-slate-200 bg-white shadow-xl gap-0">
      <DialogHeader class="pb-3 border-b border-slate-100 text-left">
        <DialogTitle class="text-sm font-bold text-slate-900">
          កែប្រែព័ត៌មានអចលនទ្រព្យ (Edit Property)
        </DialogTitle>
        <DialogDescription class="text-xs text-slate-400">
          ធ្វើបច្ចុប្បន្នភាពព័ត៌មានទូទៅនៃអចលនទ្រព្យ
        </DialogDescription>
      </DialogHeader>

      <form @submit.prevent="handleSubmit" class="pt-3 space-y-3 text-xs">
        <div>
          <label class="block font-medium text-slate-700 mb-1">ឈ្មោះអចលនទ្រព្យ *</label>
          <input
            v-model="form.name"
            required
            type="text"
            placeholder="ឧ. អាផាតមិន សាន់រ៉ាយស៍"
            class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition"
          />
        </div>

        <div>
          <label class="block font-medium text-slate-700 mb-1">អាសយដ្ឋាន</label>
          <input
            v-model="form.address"
            type="text"
            placeholder="ឧ. ផ្លូវ 315, សង្កាត់បឹងកក់ ២, ខណ្ឌទួលគោក"
            class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition"
          />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-medium text-slate-700 mb-1">ម្ចាស់កម្មសិទ្ធិ</label>
            <input
              v-model="form.ownerName"
              type="text"
              placeholder="ឧ. លោក សុខ ជា"
              class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition"
            />
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">លេខទូរស័ព្ទ</label>
            <input
              v-model="form.ownerPhone"
              type="text"
              placeholder="ឧ. 012 888 999"
              class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition"
            />
          </div>
        </div>

        <DialogFooter class="pt-3 border-t border-slate-100 flex justify-end gap-2">
          <Button variant="outline" size="sm" type="button" @click="isOpen = false">
            បោះបង់
          </Button>
          <Button type="submit" variant="primary" size="sm" :loading="loading">
            រក្សាទុក
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>

