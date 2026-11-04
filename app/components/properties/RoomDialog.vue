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

export interface RoomFormData {
  id?: string
  roomNumber: string
  floor: number
  type: string
  areaM2: number
  price: number
  status?: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance'
}

const props = withDefaults(
  defineProps<{
    open: boolean
    room?: RoomFormData | null
    propertyName?: string
    loading?: boolean
  }>(),
  {
    open: false,
    room: null,
    propertyName: '',
    loading: false
  }
)

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'save', payload: { data: RoomFormData; isEdit: boolean }): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const isEdit = computed(() => !!props.room?.id)

const form = ref<RoomFormData>({
  roomNumber: '',
  floor: 1,
  type: 'Studio',
  areaM2: 32,
  price: 250,
  status: 'Available'
})

function syncData() {
  if (props.room) {
    form.value = {
      id: props.room.id,
      roomNumber: props.room.roomNumber,
      floor: Number(props.room.floor) || 1,
      type: props.room.type || 'Studio',
      areaM2: Number(props.room.areaM2) || 30,
      price: Number(props.room.price) || 200,
      status: props.room.status || 'Available'
    }
  } else {
    form.value = {
      roomNumber: '',
      floor: 1,
      type: 'Studio',
      areaM2: 32,
      price: 250,
      status: 'Available'
    }
  }
}

watch(
  () => [props.open, props.room],
  ([newOpen]) => {
    if (newOpen) {
      syncData()
    }
  },
  { immediate: true }
)

function handleSubmit() {
  if (!form.value.roomNumber.trim()) return

  emit('save', {
    data: {
      ...form.value,
      roomNumber: form.value.roomNumber.toUpperCase(),
      floor: Number(form.value.floor) || 1,
      areaM2: Number(form.value.areaM2) || 30,
      price: Number(form.value.price) || 200
    },
    isEdit: isEdit.value
  })
}
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="sm:max-w-md rounded-2xl p-5 border border-slate-200 bg-white shadow-xl gap-0">
      <DialogHeader class="pb-3 border-b border-slate-100 text-left">
        <DialogTitle class="text-sm font-bold text-slate-900">
          {{ isEdit ? `កែប្រែបន្ទប់ (Edit Room ${form.roomNumber})` : 'បន្ថែមបន្ទប់ថ្មី (Add Room)' }}
        </DialogTitle>
        <DialogDescription class="text-xs text-slate-400">
          {{ isEdit ? `កែប្រែព័ត៌មានបន្ទប់ ${form.roomNumber}` : `បំពេញព័ត៌មានបន្ទប់ថ្មីក្នុង ${propertyName}` }}
        </DialogDescription>
      </DialogHeader>

      <form @submit.prevent="handleSubmit" class="pt-3 space-y-3 text-xs">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-medium text-slate-700 mb-1">លេខបន្ទប់ (Room #) *</label>
            <input
              v-model="form.roomNumber"
              required
              type="text"
              placeholder="ឧ. A-105"
              class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition uppercase"
            />
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">ជាន់ទី (Floor)</label>
            <AppSelect
              v-model="form.floor"
              :options="[
                { label: 'ជាន់ទី ១', value: 1 },
                { label: 'ជាន់ទី ២', value: 2 },
                { label: 'ជាន់ទី ៣', value: 3 },
                { label: 'ជាន់ទី ៤', value: 4 }
              ]"
              size="sm"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-medium text-slate-700 mb-1">ប្រភេទបន្ទប់</label>
            <AppSelect
              v-model="form.type"
              :options="[
                { label: 'Studio', value: 'Studio' },
                { label: '1 Bedroom', value: '1 Bedroom' },
                { label: '2 Bedrooms', value: '2 Bedrooms' },
                { label: 'Penthouse', value: 'Penthouse' }
              ]"
              size="sm"
            />
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">ទំហំ (m²)</label>
            <input
              v-model="form.areaM2"
              type="number"
              class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition"
            />
          </div>
        </div>

        <div :class="isEdit ? 'grid grid-cols-2 gap-3' : ''">
          <div>
            <label class="block font-medium text-slate-700 mb-1">តម្លៃជួលប្រចាំខែ (USD) *</label>
            <input
              v-model="form.price"
              required
              type="number"
              class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition"
            />
          </div>
          <div v-if="isEdit">
            <label class="block font-medium text-slate-700 mb-1">ស្ថានភាព (Status)</label>
            <AppSelect
              v-model="form.status"
              :options="[
                { label: 'ទំនេរ (Available)', value: 'Available' },
                { label: 'ជួលរួច (Occupied)', value: 'Occupied' },
                { label: 'កក់ទុក (Reserved)', value: 'Reserved' },
                { label: 'កំពុងជួសជុល (Maintenance)', value: 'Maintenance' }
              ]"
              size="sm"
            />
          </div>
        </div>

        <DialogFooter class="pt-3 border-t border-slate-100 flex justify-end gap-2">
          <Button variant="outline" size="sm" type="button" @click="isOpen = false">
            បោះបង់
          </Button>
          <Button type="submit" variant="primary" size="sm" :loading="loading">
            {{ isEdit ? 'ធ្វើបច្ចុប្បន្នភាព (Update)' : 'រក្សាទុក (Save)' }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>

