<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { computed } from 'vue'
import { cn } from '~/lib/utils'
import { iconRegistry, type IconName } from './icons'

const sizeClasses = {
  xs: 'h-3 w-3',
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4',
  lg: 'h-5 w-5',
  xl: 'h-6 w-6',
}

const props = withDefaults(
  defineProps<{
    name: IconName
    size?: keyof typeof sizeClasses
    class?: HTMLAttributes['class']
  }>(),
  {
    size: 'sm',
  }
)

const icon = computed(() => iconRegistry[props.name])
</script>

<template>
  <svg
    v-if="icon"
    :viewBox="icon.viewBox"
    :class="
      cn(
        'raw' in icon ? 'shrink-0 inline-block overflow-hidden' : 'fill-current shrink-0 inline-block',
        sizeClasses[props.size],
        props.class,
      )
    "
    aria-hidden="true"
  >
    <g v-if="'raw' in icon" v-html="icon.raw" />
    <path v-else-if="'path' in icon" :d="icon.path" />
  </svg>
</template>
