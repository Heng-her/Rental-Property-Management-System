<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { computed } from 'vue'
import { AvatarRoot, AvatarImage, AvatarFallback } from 'reka-ui'
import defaultProfileIcon from '~/assets/icon/rental-profile.png'
import { cn } from '~/lib/utils'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
export type AvatarShape = 'circle' | 'rounded'

const sizeClasses: Record<AvatarSize, string> = {
  xs: 'h-4 w-4 text-[10px]',
  sm: 'h-6 w-6 text-xs',
  md: 'h-8 w-8 text-sm',
  lg: 'h-10 w-10 text-base',
  xl: 'h-12 w-12 text-lg',
  '2xl': 'h-16 w-16 text-xl',
}

interface Props {
  src?: string | null
  alt?: string
  name?: string
  size?: AvatarSize
  shape?: AvatarShape
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  src: undefined,
  alt: 'User Profile',
  name: undefined,
  size: 'md',
  shape: 'circle',
})

const effectiveSrc = computed(() => {
  if (props.src) return props.src
  return defaultProfileIcon
})

const initials = computed(() => {
  if (!props.name) return ''
  const trimmed = props.name.trim()
  if (!trimmed) return ''
  const parts = trimmed.split(/\s+/)
  const first = parts[0]
  const last = parts[parts.length - 1]
  if (parts.length >= 2 && first && last) {
    return (first.charAt(0) + last.charAt(0)).toUpperCase()
  }
  return trimmed.charAt(0).toUpperCase()
})
</script>

<template>
  <AvatarRoot
    :class="
      cn(
        'relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden border border-slate-100/90 bg-slate-100 shadow-2xs',
        shape === 'circle' ? 'rounded-full' : 'rounded-xl',
        sizeClasses[props.size],
        props.class,
      )
    "
  >
    <AvatarImage
      :src="effectiveSrc"
      :alt="alt || name || 'User Profile'"
      class="h-full w-full object-cover"
    />
    <AvatarFallback
      class="flex h-full w-full items-center justify-center font-bold text-emerald-800 bg-emerald-50"
      :delay-ms="600"
    >
      <span v-if="initials">{{ initials }}</span>
      <img
        v-else
        :src="defaultProfileIcon"
        alt="Default Profile"
        class="h-full w-full object-cover"
      />
    </AvatarFallback>
  </AvatarRoot>
</template>
