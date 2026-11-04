<script setup lang="ts">
import Button from './button/Button.vue'
</script>

<template>
  <Button v-bind="$attrs">
    <template v-for="(_, slotName) in $slots" #[slotName]="slotProps">
      <slot :name="slotName" v-bind="slotProps" />
    </template>
  </Button>
</template>

