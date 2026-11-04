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
        <DialogTitle class="text-base font-bold text-slate-900">
          {{ isEdit ? 'Update Property (កែប្រែអចលនទ្រព្យ)' : 'Add Property (បន្ថែមអចលនទ្រព្យ)' }}
        </DialogTitle>
        <DialogDescription class="text-xs sm:text-sm text-slate-500">
          {{ isEdit ? `ID: ${form.id}` : 'បញ្ចូលព័ត៌មានដើម្បីបង្កើតអចលនទ្រព្យថ្មី' }}
        </DialogDescription>
      </DialogHeader>

      <form @submit.prevent="handleSubmit" class="pt-4 space-y-3.5 text-sm">
        <div>
          <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">Property Name *</label>
          <Input
            v-model="form.name"
            required
            type="text"
            placeholder="e.g. Whispering Pines Estate"
            class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm"
          />
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">Location</label>
            <Input
              v-model="form.location"
              type="text"
              placeholder="e.g. Tuol Kouk"
              class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm"
            />
          </div>
          <div>
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">Type</label>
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
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">Price Text</label>
            <Input
              v-model="form.priceText"
              type="text"
              placeholder="e.g. $280.0/Room"
              class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm"
            />
          </div>
          <div>
            <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">Units Count</label>
            <Input
              v-model="form.unitsCount"
              type="number"
              class="h-9 rounded-xl border-slate-200 text-xs sm:text-sm"
            />
          </div>
        </div>

        <div v-if="isEdit">
          <label class="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">Rental Status</label>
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

        <DialogFooter class="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5 mt-4">
          <Button variant="outline" size="md" class="h-10 px-4 text-sm font-semibold rounded-xl" type="button" @click="isOpen = false">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            size="md"
            class="h-10 px-5 text-sm font-semibold rounded-xl"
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

