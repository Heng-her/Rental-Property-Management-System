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
        <DialogTitle class="text-base font-bold text-slate-900">
          កែប្រែព័ត៌មានអចលនទ្រព្យ (Edit Property)
        </DialogTitle>
        <DialogDescription class="text-xs sm:text-sm text-slate-500">
          ធ្វើបច្ចុប្បន្នភាពព័ត៌មានទូទៅនៃអចលនទ្រព្យ
        </DialogDescription>
      </DialogHeader>

      <form @submit.prevent="handleSubmit" class="pt-4 space-y-3.5 text-sm">
        <div>
          <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">ឈ្មោះអចលនទ្រព្យ *</label>
          <Input
            v-model="form.name"
            required
            type="text"
            placeholder="ឧ. អាផាតមិន សាន់រ៉ាយស៍"
            class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm"
          />
        </div>

        <div>
          <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">អាសយដ្ឋាន</label>
          <Input
            v-model="form.address"
            type="text"
            placeholder="ឧ. ផ្លូវ 315, សង្កាត់បឹងកក់ ២, ខណ្ឌទួលគោក"
            class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm"
          />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">ម្ចាស់កម្មសិទ្ធិ</label>
            <Input
              v-model="form.ownerName"
              type="text"
              placeholder="ឧ. លោក សុខ ជា"
              class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm"
            />
          </div>
          <div>
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">លេខទូរស័ព្ទ</label>
            <Input
              v-model="form.ownerPhone"
              type="text"
              placeholder="ឧ. 012 888 999"
              class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm"
            />
          </div>
        </div>

        <DialogFooter class="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5 mt-4">
          <Button variant="outline" size="md" class="h-10 px-4 text-sm font-semibold rounded-xl" type="button" @click="isOpen = false">
            បោះបង់
          </Button>
          <Button type="submit" variant="primary" size="md" class="h-10 px-5 text-sm font-semibold rounded-xl" :loading="loading">
            រក្សាទុក
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>

