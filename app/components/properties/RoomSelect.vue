<script setup lang="ts">
import { computed } from 'vue'
import { DoorOpen } from '@lucide/vue'
import AppCombobox, { type ComboboxOption } from '~/components/ui/AppCombobox.vue'

interface PropertyRoomItem {
  property: string
  roomNumber: string
  floor: number
  type: string
  price: number
  status: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance'
  statusLabelKh?: string
}

const PROPERTY_ROOMS: PropertyRoomItem[] = [
  // Whispering Pines Estate
  { property: 'Whispering Pines Estate', roomNumber: 'A-101', floor: 1, type: 'Studio', price: 280, status: 'Occupied', statusLabelKh: 'ជួលរួច' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-102', floor: 1, type: '1-Bedroom', price: 310, status: 'Occupied', statusLabelKh: 'ជួលរួច' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-103', floor: 1, type: 'Studio', price: 280, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-104', floor: 1, type: '1-Bedroom', price: 320, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-201', floor: 2, type: '2-Bedroom', price: 290, status: 'Occupied', statusLabelKh: 'ជួលរួច' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-202', floor: 2, type: 'Studio', price: 280, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-203', floor: 2, type: '1-Bedroom', price: 300, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-204', floor: 2, type: 'Studio', price: 260, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-301', floor: 3, type: '1-Bedroom', price: 270, status: 'Occupied', statusLabelKh: 'ជួលរួច' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-302', floor: 3, type: 'Studio', price: 270, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Whispering Pines Estate', roomNumber: 'A-303', floor: 3, type: 'Penthouse', price: 450, status: 'Available', statusLabelKh: 'ទំនេរ' },

  // Horizon Vista Estates
  { property: 'Horizon Vista Estates', roomNumber: 'B-101', floor: 1, type: 'Studio', price: 300, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-102', floor: 1, type: '1-Bedroom', price: 340, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-105', floor: 1, type: '2-Bedroom', price: 350, status: 'Occupied', statusLabelKh: 'ជួលរួច' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-201', floor: 2, type: 'Studio', price: 310, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-202', floor: 2, type: '1-Bedroom', price: 350, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Horizon Vista Estates', roomNumber: 'B-301', floor: 3, type: 'Penthouse', price: 420, status: 'Available', statusLabelKh: 'ទំនេរ' },

  // Rose Garden Apartments
  { property: 'Rose Garden Apartments', roomNumber: 'C-101', floor: 1, type: 'Studio', price: 220, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Rose Garden Apartments', roomNumber: 'C-102', floor: 1, type: '1-Bedroom', price: 250, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Rose Garden Apartments', roomNumber: 'C-201', floor: 2, type: 'Studio', price: 230, status: 'Available', statusLabelKh: 'ទំនេរ' },
  { property: 'Rose Garden Apartments', roomNumber: 'C-202', floor: 2, type: '2-Bedroom', price: 280, status: 'Available', statusLabelKh: 'ទំនេរ' }
]

interface Props {
  modelValue?: string
  propertyName?: string
  isEdit?: boolean
  currentRoomNumber?: string
  label?: string
  required?: boolean
  disabled?: boolean
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  allowCustom?: boolean
  customLabelPrefix?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  propertyName: '',
  isEdit: false,
  currentRoomNumber: '',
  label: 'បន្ទប់ជួល (Room Number)',
  required: true,
  disabled: false,
  placeholder: 'ជ្រើសរើសបន្ទប់... (Select Room)',
  searchPlaceholder: 'វាយស្វែងរកលេខបន្ទប់, ជាន់, ឬតម្លៃ...',
  emptyText: 'រកមិនឃើញបន្ទប់នេះទេ (No room found)',
  allowCustom: true,
  customLabelPrefix: 'ប្រើបន្ទប់ថ្មី'
})

const emit = defineEmits<{
  (e: 'update:modelValue', val: string): void
  (e: 'select', option: ComboboxOption): void
  (e: 'change', val: string): void
}>()

const availableRoomOptions = computed<ComboboxOption[]>(() => {
  // 1. Filter by property if selected
  const filtered = PROPERTY_ROOMS.filter(
    (r) => !props.propertyName || r.property === props.propertyName
  )

  // 2. SORT: ទំនេរមុនគេ (Available rooms at the top first!)
  const sorted = [...filtered].sort((a, b) => {
    const aIsAvailable = a.status === 'Available' ? 0 : 1
    const bIsAvailable = b.status === 'Available' ? 0 : 1
    if (aIsAvailable !== bIsAvailable) {
      return aIsAvailable - bIsAvailable
    }

    // Secondary: Sort by floor (ascending)
    if (a.floor !== b.floor) {
      return a.floor - b.floor
    }

    // Tertiary: Numeric room number sorting
    return a.roomNumber.localeCompare(b.roomNumber, undefined, { numeric: true })
  })

  // 3. Map to ComboboxOption with disabled handling for Occupied rooms
  return sorted.map((r) => {
    let badgeVariant: ComboboxOption['badgeVariant'] = 'outline'
    if (r.status === 'Available') badgeVariant = 'outlineSuccess'
    else if (r.status === 'Reserved') badgeVariant = 'outlineWarning'
    else if (r.status === 'Maintenance') badgeVariant = 'outlineDestructive'

    const isOccupied = r.status === 'Occupied'
    const isCurrentActiveRoom =
      props.isEdit &&
      (props.currentRoomNumber === r.roomNumber || props.modelValue === r.roomNumber)
    const isDisabled = isOccupied && !isCurrentActiveRoom

    return {
      label: `បន្ទប់ ${r.roomNumber}`,
      value: r.roomNumber,
      subtext: `ជាន់ទី ${r.floor} • ${r.type} • $${r.price}/ខែ`,
      badge: isOccupied ? 'ជួលរួច (Occupied)' : (r.statusLabelKh || 'ទំនេរ (Available)'),
      badgeVariant: isOccupied ? 'outline' : badgeVariant,
      disabled: isDisabled,
      meta: {
        price: r.price,
        floor: r.floor,
        type: r.type,
        property: r.property,
        status: r.status,
        isOccupied
      }
    }
  })
})

function handleSelect(option: ComboboxOption) {
  emit('update:modelValue', String(option.value))
  emit('select', option)
  emit('change', String(option.value))
}
</script>

<template>
  <div>
    <label v-if="label" class="block text-xs font-semibold text-slate-700 mb-1">
      {{ label }} <span v-if="required" class="text-rose-500">*</span>
    </label>
    <AppCombobox :model-value="modelValue" :options="availableRoomOptions" :placeholder="placeholder"
      :search-placeholder="searchPlaceholder" :empty-text="emptyText" :prefix-icon="DoorOpen"
      :allow-custom="allowCustom" :custom-label-prefix="customLabelPrefix" :disabled="disabled"
      @update:model-value="(val) => emit('update:modelValue', String(val))" @select="handleSelect" />
  </div>
</template>
