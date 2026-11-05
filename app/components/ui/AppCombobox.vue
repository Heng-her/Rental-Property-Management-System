<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '~/components/ui/popover'
import Badge from '~/components/ui/badge/Badge.vue'
import {
  Check,
  ChevronsUpDown,
  Search,
  X,
  Plus
} from '@lucide/vue'
import { cn } from '~/lib/utils'

export interface ComboboxOption {
  label: string
  value: string | number
  subtext?: string
  badge?: string
  badgeVariant?:
    | 'default'
    | 'secondary'
    | 'destructive'
    | 'success'
    | 'warning'
    | 'info'
    | 'outline'
    | 'outlineSuccess'
    | 'outlineWarning'
    | 'outlineDestructive'
    | 'outlineInfo'
  disabled?: boolean
  meta?: Record<string, any>
}

export type RawComboboxOption = string | number | ComboboxOption

const props = withDefaults(
  defineProps<{
    modelValue?: string | number
    options?: RawComboboxOption[]
    placeholder?: string
    searchPlaceholder?: string
    emptyText?: string
    disabled?: boolean
    allowCustom?: boolean
    customLabelPrefix?: string
    clearable?: boolean
    size?: 'sm' | 'md' | 'lg'
    triggerClass?: string
    contentClass?: string
    prefixIcon?: any
  }>(),
  {
    modelValue: '',
    options: () => [],
    placeholder: 'ជ្រើសរើស... (Select)',
    searchPlaceholder: 'ស្វែងរក... (Search)',
    emptyText: 'រកមិនឃើញទិន្នន័យ (No options found)',
    disabled: false,
    allowCustom: false,
    customLabelPrefix: 'ប្រើតម្លៃ',
    clearable: false,
    size: 'md'
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', val: string | number): void
  (e: 'select', option: ComboboxOption | { label: string; value: string | number }): void
  (e: 'change', val: string | number): void
}>()

const isOpen = ref(false)
const searchQuery = ref('')
const searchInputRef = ref<HTMLInputElement | null>(null)

// Normalize options to structured ComboboxOption objects
const normalizedOptions = computed<ComboboxOption[]>(() => {
  return (props.options || []).map((opt) => {
    if (typeof opt === 'string' || typeof opt === 'number') {
      return {
        label: String(opt),
        value: opt
      }
    }
    return opt
  })
})

// Filtered options based on search query
const filteredOptions = computed<ComboboxOption[]>(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return normalizedOptions.value

  return normalizedOptions.value.filter((opt) => {
    const labelMatch = opt.label.toLowerCase().includes(q)
    const subtextMatch = opt.subtext ? opt.subtext.toLowerCase().includes(q) : false
    const badgeMatch = opt.badge ? opt.badge.toLowerCase().includes(q) : false
    const valueMatch = String(opt.value).toLowerCase().includes(q)
    return labelMatch || subtextMatch || badgeMatch || valueMatch
  })
})

// Check if search query exactly matches an existing option value or label
const exactMatchExists = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return true
  return normalizedOptions.value.some(
    (opt) =>
      opt.label.toLowerCase() === q ||
      String(opt.value).toLowerCase() === q
  )
})

// Current selected option object
const selectedOption = computed(() => {
  if (props.modelValue === undefined || props.modelValue === null || props.modelValue === '') {
    return null
  }
  return normalizedOptions.value.find(
    (opt) => String(opt.value) === String(props.modelValue)
  ) || null
})

// Focus search input when popover opens
watch(isOpen, (open) => {
  if (open) {
    searchQuery.value = ''
    nextTick(() => {
      searchInputRef.value?.focus()
    })
  }
})

function handleSelect(option: ComboboxOption) {
  if (option.disabled) return
  emit('update:modelValue', option.value)
  emit('select', option)
  emit('change', option.value)
  isOpen.value = false
}

function handleSelectCustom() {
  const trimmed = searchQuery.value.trim()
  if (!trimmed) return
  const customOpt = { label: trimmed, value: trimmed }
  emit('update:modelValue', trimmed)
  emit('select', customOpt)
  emit('change', trimmed)
  isOpen.value = false
}

function handleClear(e: Event) {
  e.stopPropagation()
  emit('update:modelValue', '')
  emit('change', '')
}

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'h-9 text-xs rounded-xl px-3 py-1.5'
    case 'lg':
      return 'h-11 text-sm rounded-xl px-4 py-2.5'
    case 'md':
    default:
      return 'h-9.5 text-xs sm:text-sm rounded-xl px-3.5 py-2'
  }
})
</script>

<template>
  <Popover v-model:open="isOpen">
    <PopoverTrigger as-child>
      <button
        type="button"
        role="combobox"
        :aria-expanded="isOpen"
        :disabled="disabled"
        :class="cn(
          'w-full flex items-center justify-between gap-2 bg-white border border-slate-200 text-slate-800 shadow-2xs hover:bg-slate-50/80 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all font-medium select-none text-left',
          disabled && 'opacity-50 cursor-not-allowed bg-slate-50',
          sizeClasses,
          triggerClass
        )"
      >
        <div class="flex items-center gap-2 truncate flex-1 min-w-0">
          <component
            :is="prefixIcon"
            v-if="prefixIcon"
            class="h-4 w-4 text-slate-400 shrink-0"
          />
          <template v-if="selectedOption">
            <span class="truncate font-semibold text-slate-800">
              {{ selectedOption.label }}
            </span>
            <span
              v-if="selectedOption.subtext"
              class="text-xs text-slate-400 truncate hidden sm:inline"
            >
              • {{ selectedOption.subtext }}
            </span>
          </template>
          <template v-else-if="modelValue">
            <span class="truncate font-semibold text-slate-800">
              {{ modelValue }}
            </span>
          </template>
          <span v-else class="text-slate-400 truncate font-normal">
            {{ placeholder }}
          </span>
        </div>

        <div class="flex items-center gap-1 shrink-0 text-slate-400">
          <button
            v-if="clearable && (modelValue || selectedOption)"
            type="button"
            class="p-0.5 hover:text-slate-600 rounded"
            @click="handleClear"
          >
            <X class="h-3.5 w-3.5" />
          </button>
          <ChevronsUpDown class="h-4 w-4 shrink-0 opacity-70" />
        </div>
      </button>
    </PopoverTrigger>

    <PopoverContent
      align="start"
      :class="cn(
        'w-[var(--radix-popover-trigger-width)] min-w-[280px] p-0 shadow-lg rounded-xl border border-slate-200 bg-white z-50 overflow-hidden',
        contentClass
      )"
    >
      <!-- Search Input Header -->
      <div class="p-2 border-b border-slate-100 flex items-center gap-2 bg-slate-50/50">
        <Search class="h-4 w-4 text-slate-400 shrink-0 ml-1" />
        <input
          ref="searchInputRef"
          v-model="searchQuery"
          type="text"
          :placeholder="searchPlaceholder"
          class="w-full bg-transparent text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none py-1"
          @keydown.enter.prevent="allowCustom && !exactMatchExists ? handleSelectCustom() : null"
        />
        <button
          v-if="searchQuery"
          type="button"
          class="p-1 text-slate-400 hover:text-slate-600 rounded"
          @click="searchQuery = ''"
        >
          <X class="h-3.5 w-3.5" />
        </button>
      </div>

      <!-- Options List -->
      <div class="max-h-60 overflow-y-auto p-1.5 space-y-1">
        <button
          v-for="opt in filteredOptions"
          :key="String(opt.value)"
          type="button"
          :disabled="opt.disabled"
          :class="cn(
            'w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-left text-xs sm:text-sm transition-colors',
            String(opt.value) === String(modelValue)
              ? 'bg-emerald-50/80 text-emerald-900 font-semibold'
              : 'hover:bg-slate-100 text-slate-700',
            opt.disabled && 'opacity-45 cursor-not-allowed bg-slate-50/80 hover:bg-slate-50/80 text-slate-400 select-none'
          )"
          @click="handleSelect(opt)"
        >
          <div class="flex items-center gap-2 truncate min-w-0 flex-1">
            <span class="truncate">{{ opt.label }}</span>
            <span
              v-if="opt.subtext"
              class="text-xs text-slate-400 font-normal truncate"
            >
              {{ opt.subtext }}
            </span>
          </div>

          <div class="flex items-center gap-2 shrink-0">
            <Badge
              v-if="opt.badge"
              :variant="opt.badgeVariant || 'default'"
              size="xs"
              class="text-[10px] px-1.5 py-0.2"
            >
              {{ opt.badge }}
            </Badge>

            <Check
              v-if="String(opt.value) === String(modelValue)"
              class="h-4 w-4 text-emerald-600 shrink-0"
            />
          </div>
        </button>

        <!-- Custom Value Option (When user searches for a value not in the list) -->
        <button
          v-if="allowCustom && searchQuery.trim() && !exactMatchExists"
          type="button"
          class="w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-xs sm:text-sm text-emerald-700 hover:bg-emerald-50 transition-colors border-t border-slate-100 mt-1 font-medium"
          @click="handleSelectCustom"
        >
          <Plus class="h-3.5 w-3.5 text-emerald-600 shrink-0" />
          <span class="truncate">
            {{ customLabelPrefix }} <strong class="font-bold underline">"{{ searchQuery.trim() }}"</strong>
          </span>
        </button>

        <!-- Empty State -->
        <div
          v-if="filteredOptions.length === 0 && (!allowCustom || !searchQuery.trim())"
          class="py-6 px-3 text-center text-xs text-slate-400"
        >
          {{ emptyText }}
        </div>
      </div>
    </PopoverContent>
  </Popover>
</template>

