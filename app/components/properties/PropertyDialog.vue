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

export interface PropertyItemData {
  id?: string
  name: string
  location: string
  priceText: string
  unitsCount: number
  statusType?: 'rent' | 'due' | 'empty'
  propertyType: 'Apartment' | 'Condo' | 'Villa' | 'Commercial'
}

const props = withDefaults(
  defineProps<{
    open: boolean
    property?: PropertyItemData | null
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
  (e: 'save', payload: { data: PropertyItemData; isEdit: boolean }): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const isEdit = computed(() => !!props.property?.id)

const form = ref<PropertyItemData>({
  name: '',
  location: '',
  propertyType: 'Apartment',
  priceText: '$250/Room',
  unitsCount: 12,
  statusType: 'rent'
})

function syncFormData() {
  if (props.property) {
    form.value = {
      id: props.property.id,
      name: props.property.name,
      location: props.property.location,
      propertyType: props.property.propertyType,
      priceText: props.property.priceText,
      unitsCount: Number(props.property.unitsCount) || 1,
      statusType: props.property.statusType || 'rent'
    }
  } else {
    form.value = {
      name: '',
      location: '',
      propertyType: 'Apartment',
      priceText: '$250/Room',
      unitsCount: 12,
      statusType: 'rent'
    }
  }
}

watch(
  () => [props.open, props.property],
  ([newOpen]) => {
    if (newOpen) {
      syncFormData()
    }
  },
  { immediate: true }
)

function handleSubmit() {
  if (!form.value.name.trim()) return

  emit('save', {
    data: {
      ...form.value,
      unitsCount: Number(form.value.unitsCount) || 1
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
          {{ isEdit ? 'Update Property (កែប្រែអចលនទ្រព្យ)' : 'Add Property (បន្ថែមអចលនទ្រព្យ)' }}
        </DialogTitle>
        <DialogDescription class="text-xs text-slate-400">
          {{ isEdit ? `ID: ${form.id}` : 'បញ្ចូលព័ត៌មានដើម្បីបង្កើតអចលនទ្រព្យថ្មី' }}
        </DialogDescription>
      </DialogHeader>

      <form @submit.prevent="handleSubmit" class="pt-3 space-y-3 text-xs">
        <div>
          <label class="block font-medium text-slate-700 mb-1">Property Name *</label>
          <input
            v-model="form.name"
            required
            type="text"
            placeholder="e.g. Whispering Pines Estate"
            class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition"
          />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-medium text-slate-700 mb-1">Location</label>
            <input
              v-model="form.location"
              type="text"
              placeholder="e.g. Tuol Kouk"
              class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition"
            />
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">Type</label>
            <AppSelect
              v-model="form.propertyType"
              :options="[
                { label: 'Apartment', value: 'Apartment' },
                { label: 'Condo', value: 'Condo' },
                { label: 'Villa', value: 'Villa' },
                { label: 'Commercial', value: 'Commercial' }
              ]"
              placeholder="Select type"
              size="sm"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-medium text-slate-700 mb-1">Price Text</label>
            <input
              v-model="form.priceText"
              type="text"
              placeholder="e.g. $280.0/Room"
              class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition"
            />
          </div>
          <div>
            <label class="block font-medium text-slate-700 mb-1">Units Count</label>
            <input
              v-model="form.unitsCount"
              type="number"
              class="w-full h-9 rounded-xl border border-slate-200 px-3 text-xs focus:border-emerald-500 focus:outline-none transition"
            />
          </div>
        </div>

        <div v-if="isEdit">
          <label class="block font-medium text-slate-700 mb-1">Rental Status</label>
          <AppSelect
            v-model="form.statusType"
            :options="[
              { label: 'Rent (ជួលរួច)', value: 'rent' },
              { label: 'Due (ជិតដល់ថ្ងៃ)', value: 'due' },
              { label: 'Empty (នៅទំនេរ)', value: 'empty' }
            ]"
            size="sm"
          />
        </div>

        <DialogFooter class="pt-3 border-t border-slate-100 flex justify-end gap-2">
          <Button variant="outline" size="sm" type="button" @click="isOpen = false">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="sm"
            :loading="loading"
            :loading-text="isEdit ? 'Updating...' : 'Saving...'"
          >
            {{ isEdit ? 'Update Changes' : 'Save Property' }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>

