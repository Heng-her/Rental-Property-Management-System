<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Settings - SmartRent'
})
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold tracking-tight text-slate-900">Settings</h1>
      <p class="text-xs text-slate-500 mt-1">Configure company profiles, currency, invoice formats, and system defaults</p>
    </div>

    <div class="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <div class="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
        ⚙️
      </div>
      <h3 class="mt-3 text-sm font-semibold text-slate-900">System Preferences</h3>
      <p class="mt-1 text-xs text-slate-500">
        Manage global organization settings, billing cycles, and notification channels.
      </p>
    </div>
  </div>
</template>

