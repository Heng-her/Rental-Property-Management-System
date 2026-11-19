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
import { ROOM_ICON_OPTIONS, getRoomIcon } from './roomIcons'

export interface RoomFormData {
  id?: string
  roomNumber: string
  floor: number
  type: string
  areaM2: number
  price: number
  status?: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance' | 'Overdue'
  icon?: string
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
  status: 'Available',
  icon: 'DoorOpen'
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
      status: props.room.status || 'Available',
      icon: props.room.icon || (props.room.type?.toLowerCase().includes('bed') ? 'BedDouble' : 'DoorOpen')
    }
  } else {
    form.value = {
      roomNumber: '',
      floor: 1,
      type: 'Studio',
      areaM2: 32,
      price: 250,
      status: 'Available',
      icon: 'DoorOpen'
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
      price: Number(form.value.price) || 200,
      icon: form.value.icon || 'DoorOpen'
    },
    isEdit: isEdit.value
  })
}
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="sm:max-w-lg rounded-2xl p-5 border border-slate-200 bg-white shadow-xl gap-0 max-h-[90vh] overflow-y-auto">
      <DialogHeader class="pb-3 border-b border-slate-100 text-left">
        <DialogTitle class="text-base font-bold text-slate-900">
          {{ isEdit ? `កែប្រែបន្ទប់ (Edit Room ${form.roomNumber})` : 'បន្ថែមបន្ទប់ថ្មី (Add Room)' }}
        </DialogTitle>
        <DialogDescription class="text-xs sm:text-sm text-slate-500">
          {{ isEdit ? `កែប្រែព័ត៌មានបន្ទប់ ${form.roomNumber}` : `បំពេញព័ត៌មានបន្ទប់ថ្មីក្នុង ${propertyName}` }}
        </DialogDescription>
      </DialogHeader>

      <form @submit.prevent="handleSubmit" class="pt-4 space-y-4 text-sm">
        <!-- Room Number & Floor -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">លេខបន្ទប់ (Room #) *</label>
            <Input v-model="form.roomNumber" required type="text" placeholder="ឧ. A-105"
              class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm uppercase" />
          </div>
          <div>
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">ជាន់ទី (Floor)</label>
            <AppSelect v-model="form.floor" :options="[
              { label: 'ជាន់ទី ១', value: 1 },
              { label: 'ជាន់ទី ២', value: 2 },
              { label: 'ជាន់ទី ៣', value: 3 },
              { label: 'ជាន់ទី ៤', value: 4 }
            ]" size="sm" />
          </div>
        </div>

        <!-- Room Type & Area -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">ប្រភេទបន្ទប់</label>
            <AppSelect v-model="form.type" :options="[
              { label: 'Studio', value: 'Studio' },
              { label: '1 Bedroom', value: '1 Bedroom' },
              { label: '2 Bedrooms', value: '2 Bedrooms' },
              { label: 'Penthouse', value: 'Penthouse' }
            ]" size="sm" />
          </div>
          <div>
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">ទំហំ (m²)</label>
            <Input v-model="form.areaM2" type="number" class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm" />
          </div>
        </div>

        <!-- Price & Status -->
        <div :class="isEdit ? 'grid grid-cols-2 gap-3' : ''">
          <div>
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">តម្លៃជួលប្រចាំខែ (USD) *</label>
            <Input v-model="form.price" required type="number"
              class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm" />
          </div>
          <div v-if="isEdit">
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">ស្ថានភាព (Status)</label>
            <AppSelect v-model="form.status" :options="[
              { label: 'ទំនេរ (Available)', value: 'Available' },
              { label: 'ជួលរួច (Occupied)', value: 'Occupied' },
              { label: 'កក់ទុក (Reserved)', value: 'Reserved' },
              { label: 'ហួសកំណត់ (Overdue)', value: 'Overdue' },
              { label: 'កំពុងជួសជុល (Maintenance)', value: 'Maintenance' }
            ]" size="sm" />
          </div>
        </div>

        <!-- Room Icon Selection Section (Replaces Image Upload) -->
        <div class="space-y-2 pt-2 border-t border-slate-100">
          <div class="flex items-center justify-between">
            <label class="block text-xs sm:text-sm font-medium text-slate-700">
              ជ្រើសរើសរូបតំណាងបន្ទប់ (Select Room Icon) *
            </label>
            <div class="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md font-medium border border-emerald-100">
              <component :is="getRoomIcon(form.icon)" class="h-3.5 w-3.5" />
              <span>បានជ្រើសរើស</span>
            </div>
          </div>

          <!-- Icon Selection Grid -->
          <div class="grid grid-cols-3 sm:grid-cols-4 gap-2">
            <button
              v-for="item in ROOM_ICON_OPTIONS"
              :key="item.id"
              type="button"
              @click="form.icon = item.id"
              :class="[
                'flex flex-col items-center justify-center p-2 rounded-xl border text-center transition-all cursor-pointer gap-1 group',
                form.icon === item.id
                  ? 'border-emerald-500 bg-emerald-50/80 text-emerald-800 ring-2 ring-emerald-500/25 shadow-2xs'
                  : 'border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-600'
              ]"
            >
              <div
                :class="[
                  'h-8 w-8 rounded-lg flex items-center justify-center transition-colors',
                  form.icon === item.id
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-800'
                ]"
              >
                <component :is="item.icon" class="h-4 w-4" />
              </div>
              <div class="space-y-0.5">
                <span class="block text-[11px] font-semibold leading-tight">{{ item.labelKh }}</span>
                <span class="block text-[9px] text-slate-400 leading-tight">{{ item.labelEn }}</span>
              </div>
            </button>
          </div>
        </div>

        <!-- Footer Actions -->
        <DialogFooter class="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5 mt-4">
          <Button variant="outline" size="md" type="button" @click="isOpen = false">
            បោះបង់
          </Button>
          <Button type="submit" variant="primary" size="md" :loading="loading">
            {{ isEdit ? 'ធ្វើបច្ចុប្បន្នភាព (Update)' : 'រក្សាទុក (Save)' }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
