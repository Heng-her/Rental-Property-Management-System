<script setup lang="ts">
import { computed } from 'vue'

export interface TabItem {
  value: string | number
  label: string
  icon?: any
  badge?: string | number
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    modelValue: string | number
    items?: TabItem[]
    variant?: 'pill' | 'underline'
    size?: 'sm' | 'md'
    containerClass?: string
  }>(),
  {
    items: () => [],
    variant: 'pill',
    size: 'sm',
    containerClass: ''
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', value: string | number): void
}>()

function selectTab(tab: TabItem) {
  if (tab.disabled) return
  emit('update:modelValue', tab.value)
  emit('change', tab.value)
}
</script>

<template>
  <div
    role="tablist"
    :class="[
      'flex items-center gap-2 overflow-x-auto scrollbar-none',
      containerClass
    ]"
  >
    <template v-for="item in items" :key="item.value">
      <button
        type="button"
        role="tab"
        :aria-selected="modelValue === item.value"
        :disabled="item.disabled"
        @click="selectTab(item)"
        :class="[
          'inline-flex items-center gap-2 rounded-xl font-semibold transition cursor-pointer shrink-0 select-none',
          size === 'sm' ? 'px-3.5 py-2 text-xs' : 'px-4 py-2.5 text-sm',
          variant === 'pill' && (modelValue === item.value
            ? 'bg-emerald-600 text-white shadow-2xs'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'),
          variant === 'underline' && (modelValue === item.value
            ? 'text-emerald-600 border-b-2 border-emerald-600 rounded-none pb-2'
            : 'text-slate-500 hover:text-slate-800 rounded-none pb-2'),
          item.disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''
        ]"
      >
        <!-- Custom Tab Item Slot -->
        <slot
          name="item"
          :item="item"
          :is-active="modelValue === item.value"
          :select="() => selectTab(item)"
        >
          <!-- Icon -->
          <slot
            name="icon"
            :item="item"
            :is-active="modelValue === item.value"
          >
            <component
              :is="item.icon"
              v-if="item.icon"
              class="h-4 w-4 shrink-0"
            />
          </slot>

          <!-- Label -->
          <slot
            name="label"
            :item="item"
            :is-active="modelValue === item.value"
          >
            <span>{{ item.label }}</span>
          </slot>

          <!-- Badge -->
          <slot
            name="badge"
            :item="item"
            :is-active="modelValue === item.value"
          >
            <span
              v-if="item.badge !== undefined && item.badge !== null"
              :class="[
                'rounded-full px-1.5 py-0.2 text-[10px]',
                modelValue === item.value
                  ? 'bg-white/20 text-white'
                  : 'bg-slate-200 text-slate-700'
              ]"
            >
              {{ item.badge }}
            </span>
          </slot>
        </slot>
      </button>
    </template>
  </div>
</template>

