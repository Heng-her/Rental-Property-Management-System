<script setup lang="ts">
import AppIcon from '~/components/ui/AppIcon.vue'
import type { IconName } from '~/components/ui/icons'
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
