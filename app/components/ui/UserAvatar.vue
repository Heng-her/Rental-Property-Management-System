<script setup lang="ts">
import AppAvatar, { type AvatarSize, type AvatarShape } from './AppAvatar.vue'
import type { HTMLAttributes } from 'vue'

const props = defineProps<{
  src?: string | null
  alt?: string
  name?: string
  size?: AvatarSize
  shape?: AvatarShape
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <AppAvatar v-bind="props" />
</template>

