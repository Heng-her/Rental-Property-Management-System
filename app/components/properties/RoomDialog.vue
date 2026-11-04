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
import {
  Image as ImageIcon,
  UploadCloud,
  Trash2,
  Link2
} from '@lucide/vue'

export interface RoomFormData {
  id?: string
  roomNumber: string
  floor: number
  type: string
  areaM2: number
  price: number
  status?: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance' | 'Overdue'
  imageUrl?: string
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
  imageUrl: ''
})

// Image Upload States
const fileInputRef = ref<HTMLInputElement | null>(null)
const isDragging = ref(false)
const showUrlInput = ref(false)
const tempUrl = ref('')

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
      imageUrl: props.room.imageUrl || ''
    }
  } else {
    form.value = {
      roomNumber: '',
      floor: 1,
      type: 'Studio',
      areaM2: 32,
      price: 250,
      status: 'Available',
      imageUrl: ''
    }
  }
  tempUrl.value = ''
  showUrlInput.value = false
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

function triggerFileInput() {
  fileInputRef.value?.click()
}

function handleFileChange(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (file) {
    processFile(file)
  }
}

function handleFileDrop(event: DragEvent) {
  isDragging.value = false
  const file = event.dataTransfer?.files?.[0]
  if (file && file.type.startsWith('image/')) {
    processFile(file)
  }
}

function processFile(file: File) {
  const reader = new FileReader()
  reader.onload = (e) => {
    form.value.imageUrl = e.target?.result as string
  }
  reader.readAsDataURL(file)
}

function removeImage() {
  form.value.imageUrl = ''
  tempUrl.value = ''
  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }
}

function applyUrl() {
  if (tempUrl.value.trim()) {
    form.value.imageUrl = tempUrl.value.trim()
    tempUrl.value = ''
    showUrlInput.value = false
  }
}

function handleSubmit() {
  if (!form.value.roomNumber.trim()) return

  emit('save', {
    data: {
      ...form.value,
      roomNumber: form.value.roomNumber.toUpperCase(),
      floor: Number(form.value.floor) || 1,
      areaM2: Number(form.value.areaM2) || 30,
      price: Number(form.value.price) || 200,
      imageUrl: form.value.imageUrl?.trim() || undefined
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

        <!-- Room Thumbnail Image Upload & Delete Section -->
        <div class="space-y-1.5 pt-1 border-t border-slate-100">
          <div class="flex items-center justify-between">
            <label class="block text-xs sm:text-sm font-medium text-slate-700">
              រូបភាពបន្ទប់ (Room Thumbnail - 16:9)
            </label>
            <Button
              v-if="!form.imageUrl"
              type="button"
              variant="link"
              size="xs"
              class="h-auto p-0 text-xs text-emerald-600 hover:text-emerald-700 font-semibold gap-1"
              @click="showUrlInput = !showUrlInput"
            >
              <Link2 class="h-3 w-3" />
              <span>{{ showUrlInput ? 'ជ្រើសរើសឯកសារ' : 'ប្រើតំណរូបភាព URL' }}</span>
            </Button>
          </div>

          <!-- 1. Display Image Preview with Delete & Change Button -->
          <div
            v-if="form.imageUrl"
            class="relative rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video group shadow-xs"
          >
            <img
              :src="form.imageUrl"
              alt="Room preview"
              class="w-full h-full object-cover"
            />

            <!-- Subtle dark overlay for action buttons readability -->
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-slate-900/40 opacity-90 transition-opacity" />

            <!-- Top Left: Thumbnail Badge -->
            <div class="absolute top-2.5 left-2.5">
              <span class="inline-flex items-center gap-1 rounded-md bg-slate-900/75 backdrop-blur-xs px-2 py-0.5 text-[11px] font-semibold text-white shadow-xs">
                <ImageIcon class="h-3 w-3 text-slate-300" />
                <span>រូបភាពបន្ទប់ (16:9)</span>
              </span>
            </div>

            <!-- Top Right: Delete Image Button -->
            <Button
              type="button"
              variant="destructive"
              size="xs"
              class="absolute top-2.5 right-2.5 shadow-md gap-1 bg-rose-600 hover:bg-rose-700 text-white font-semibold"
              @click="removeImage"
              title="លុបរូបភាពចេញ"
            >
              <Trash2 class="h-3.5 w-3.5" />
              <span>លុបរូបភាព (Delete)</span>
            </Button>

            <!-- Bottom Left: Change Image Button -->
            <Button
              type="button"
              variant="secondary"
              size="xs"
              class="absolute bottom-2.5 left-2.5 shadow-md gap-1 bg-white/95 hover:bg-white text-slate-800 font-semibold border border-slate-200/80"
              @click="triggerFileInput"
              title="ផ្លាស់ប្តូររូបភាព"
            >
              <UploadCloud class="h-3.5 w-3.5 text-slate-600" />
              <span>ប្តូររូបភាព</span>
            </Button>
          </div>

          <!-- 2. No Image: Dropzone / URL Input Mode -->
          <div v-else>
            <!-- URL Input Mode -->
            <div v-if="showUrlInput" class="flex gap-2">
              <Input
                v-model="tempUrl"
                type="url"
                placeholder="https://images.unsplash.com/... ឬតំណរូបភាព"
                class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm flex-1"
                @keydown.enter.prevent="applyUrl"
              />
              <Button
                type="button"
                variant="primary"
                size="sm"
                class="shrink-0 h-9 font-semibold"
                :disabled="!tempUrl.trim()"
                @click="applyUrl"
              >
                <span>ដាក់រូប</span>
              </Button>
            </div>

            <!-- Drag & Drop Upload Zone Mode -->
            <div
              v-else
              role="button"
              tabindex="0"
              @click="triggerFileInput"
              @keydown.enter.prevent="triggerFileInput"
              @keydown.space.prevent="triggerFileInput"
              @dragover.prevent="isDragging = true"
              @dragleave.prevent="isDragging = false"
              @drop.prevent="handleFileDrop"
              :class="[
                'rounded-xl border-2 border-dashed p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-1.5',
                isDragging
                  ? 'border-emerald-500 bg-emerald-50/60'
                  : 'border-slate-200 hover:border-emerald-500/60 bg-slate-50/60 hover:bg-emerald-50/20'
              ]"
            >
              <div class="h-10 w-10 rounded-xl bg-white shadow-2xs border border-slate-200/80 flex items-center justify-center text-slate-400 group-hover:text-emerald-600">
                <UploadCloud class="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <span class="text-xs font-semibold text-slate-800 block">
                  ចុចដើម្បីជ្រើសរើសរូបភាព ឬអូសទម្លាក់ទីនេះ
                </span>
                <span class="text-[11px] text-slate-400 block mt-0.5">
                  PNG, JPG, WebP ទំហំមិនលើស 5MB (ទម្រង់ 16:9 ស័ក្តិសមបំផុត)
                </span>
              </div>
            </div>
          </div>

          <!-- Hidden Native File Input -->
          <input
            ref="fileInputRef"
            type="file"
            accept="image/*"
            class="hidden"
            @change="handleFileChange"
          />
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
