<script setup lang="ts">
import { computed } from 'vue'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup
} from './select'
import { cn } from '~/lib/utils'

export interface SelectOptionItem {
  label: string
  value: string | number
  disabled?: boolean
  description?: string
}

export type SelectOption = string | number | SelectOptionItem

const props = withDefaults(
  defineProps<{
    modelValue?: string | number
    options?: SelectOption[]
    placeholder?: string
    disabled?: boolean
    size?: 'sm' | 'md' | 'lg'
    prefix?: string
    triggerClass?: string
    contentClass?: string
  }>(),
  {
    placeholder: 'Select...',
    disabled: false,
    size: 'md'
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', val: string): void
  (e: 'change', val: string): void
}>()

// Convert strings/numbers to standard { label, value } objects
const normalizedOptions = computed<SelectOptionItem[]>(() => {
  if (!props.options) return []
  return props.options.map((opt) => {
    if (typeof opt === 'string' || typeof opt === 'number') {
      return {
        label: String(opt),
        value: String(opt)
      }
    }
    return {
      label: opt.label,
      value: String(opt.value),
      disabled: opt.disabled,
      description: opt.description
    }
  })
})

const stringValue = computed(() => {
  return props.modelValue !== undefined && props.modelValue !== null
    ? String(props.modelValue)
    : undefined
})

function handleValueChange(val: any) {
  const result = val !== null && val !== undefined ? String(val) : ''
  emit('update:modelValue', result)
  emit('change', result)
}

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'h-8 text-xs rounded-xl px-2.5 py-1'
    case 'lg':
      return 'h-11 text-sm rounded-xl px-4 py-2.5'
    case 'md':
    default:
      return 'h-9 text-xs sm:text-sm rounded-xl px-3 py-1.5'
  }
})
</script>

<template>
  <Select :model-value="stringValue" :disabled="disabled" @update:model-value="handleValueChange">
    <SelectTrigger
      :class="
        cn(
          'w-full bg-white border border-slate-200 text-slate-800 shadow-2xs hover:bg-slate-50/80 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30 transition-all font-medium',
          sizeClasses,
          triggerClass
        )
      "
    >
      <div class="flex items-center gap-1.5 truncate text-left">
        <span v-if="prefix" class="font-normal text-slate-400 shrink-0 text-xs">
          {{ prefix }}
        </span>
        <SelectValue :placeholder="placeholder" />
      </div>
    </SelectTrigger>

    <SelectContent
      :class="
        cn(
          'rounded-xl border border-slate-200 bg-white p-1 text-slate-800 shadow-lg min-w-[8rem] z-50',
          contentClass
        )
      "
    >
      <SelectGroup>
        <slot>
          <SelectItem
            v-for="opt in normalizedOptions"
            :key="opt.value"
            :value="opt.value"
            :disabled="opt.disabled"
            class="rounded-lg text-xs font-medium py-1.5 pl-7 pr-3 cursor-pointer hover:bg-emerald-50 hover:text-emerald-700 focus:bg-emerald-50 focus:text-emerald-700 transition-colors"
          >
            <slot name="option" :option="opt">
              <div class="flex flex-col">
                <span>{{ opt.label }}</span>
                <span v-if="opt.description" class="text-[10px] text-slate-400">
                  {{ opt.description }}
                </span>
              </div>
            </slot>
          </SelectItem>
        </slot>
      </SelectGroup>
    </SelectContent>
  </Select>
</template>
