<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import type { IconName } from './icons'
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
  name: IconName
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <AppIcon v-bind="props" />
</template>
