<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from '~/components/ui/AppIcon.vue'
import { cn } from '~/lib/utils'

export interface TelegramButtonProps {
  telegram?: string
  phone?: string
  size?: 'xs' | 'sm' | 'md'
  showLabel?: boolean
  label?: string
  class?: string
}

const props = withDefaults(defineProps<TelegramButtonProps>(), {
  size: 'xs',
  showLabel: true,
  label: 'Telegram'
})

function formatTelegramUrl(input?: string): string | null {
  if (!input) return null
  const clean = input.trim().replace(/\s+/g, '')
  if (!clean) return null

  if (clean.startsWith('http://') || clean.startsWith('https://')) {
    return clean
  }
  if (clean.startsWith('@')) {
    return `https://t.me/${clean.substring(1)}`
  }
  let phone = clean.replace(/[^0-9+]/g, '')
  if (phone.startsWith('0')) {
    phone = '+855' + phone.substring(1)
  } else if (!phone.startsWith('+') && phone.length >= 8) {
    phone = '+' + phone
  }
  return `https://t.me/${phone}`
}

const telegramTarget = computed(() => props.phone || props.telegram)
const telegramUrl = computed(() => formatTelegramUrl(telegramTarget.value))

const sizeVariants = {
  xs: 'px-1.5 py-0.5 text-[10px] gap-1',
  sm: 'px-2 py-1 text-xs gap-1.5',
  md: 'px-3 py-1.5 text-xs sm:text-sm gap-2'
}

const iconSizes = {
  xs: 'h-2.5 w-2.5',
  sm: 'h-3.5 w-3.5',
  md: 'h-4 w-4'
}
</script>

<template>
  <a
    v-if="telegramUrl"
    :href="telegramUrl"
    target="_blank"
    rel="noopener noreferrer"
    :class="cn(
      'inline-flex items-center rounded-md font-semibold transition shrink-0 select-none cursor-pointer',
      'bg-sky-50 text-sky-600 hover:bg-sky-600 hover:text-white border border-sky-200/80 shadow-2xs',
      sizeVariants[props.size],
      props.class
    )"
    :title="`ទាក់ទងតាម Telegram (${telegramTarget})`"
    @click.stop
  >
    <AppIcon name="telegram" :class="cn(iconSizes[props.size], 'shrink-0')" />
    <span v-if="props.showLabel">{{ props.label }}</span>
  </a>
</template>

