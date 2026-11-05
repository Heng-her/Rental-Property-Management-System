<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  DateFormatter,
  type DateValue,
  parseDate,
  getLocalTimeZone
} from '@internationalized/date'
import { Calendar as CalendarIcon, X } from '@lucide/vue'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '~/components/ui/popover'
import Calendar from '~/components/ui/calendar/Calendar.vue'
import { cn } from '~/lib/utils'

interface Props {
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  class?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  placeholder: 'ជ្រើសរើសកាលបរិច្ឆេទ',
  disabled: false
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const isOpen = ref(false)

// Internal DateValue for Reka Calendar
const selectedDate = ref<DateValue | undefined>()

function syncFromModel() {
  if (props.modelValue && typeof props.modelValue === 'string') {
    try {
      // Handles 'YYYY-MM-DD' format
      const cleaned = props.modelValue.trim().split('T')[0]
      if (cleaned) {
        selectedDate.value = parseDate(cleaned)
        return
      }
    } catch {
      // If parsing fails, fall back to undefined
    }
  }
  selectedDate.value = undefined
}

watch(() => props.modelValue, syncFromModel, { immediate: true })

function handleDateSelect(val: DateValue | undefined) {
  selectedDate.value = val
  if (val) {
    const str = val.toString() // Outputs 'YYYY-MM-DD'
    emit('update:modelValue', str)
    isOpen.value = false
  } else {
    emit('update:modelValue', '')
  }
}

// Friendly Date Formatter (e.g. '15 មករា 2026')
const df = new DateFormatter('km-KH', {
  dateStyle: 'medium'
})

const formattedDisplay = computed(() => {
  if (!selectedDate.value) return ''
  try {
    return df.format(selectedDate.value.toDate(getLocalTimeZone()))
  } catch {
    return selectedDate.value.toString()
  }
})

function clearDate(e: Event) {
  e.stopPropagation()
  selectedDate.value = undefined
  emit('update:modelValue', '')
}
</script>

<template>
  <Popover v-model:open="isOpen">
    <PopoverTrigger as-child>
      <button
        type="button"
        :disabled="disabled"
        :class="cn(
          'flex h-9 w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-1.5 text-xs sm:text-sm text-slate-800 transition cursor-pointer select-none',
          'hover:bg-white hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500',
          !modelValue && 'text-slate-400 font-normal',
          disabled && 'cursor-not-allowed opacity-50',
          props.class
        )"
      >
        <div class="flex items-center gap-2 truncate">
          <CalendarIcon class="h-4 w-4 text-slate-400 shrink-0" />
          <span class="truncate">{{ formattedDisplay || placeholder }}</span>
        </div>

        <span
          v-if="modelValue && !disabled"
          class="p-0.5 rounded-full hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition"
          title="លុបកាលបរិច្ឆេទ"
          @click="clearDate"
        >
          <X class="h-3 w-3" />
        </span>
      </button>
    </PopoverTrigger>

    <PopoverContent class="w-auto p-0 rounded-2xl border border-slate-200 bg-white shadow-xl z-50" align="start">
      <Calendar
        :model-value="selectedDate"
        @update:model-value="handleDateSelect"
        initial-focus
      />
    </PopoverContent>
  </Popover>
</template>

