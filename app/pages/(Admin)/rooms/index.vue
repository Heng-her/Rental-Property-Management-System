<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Rooms & Units - SmartRent'
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Rooms &amp; Units</h1>
        <p class="text-xs text-slate-500 mt-1">Manage rental units, prices, availability, and utility meters</p>
      </div>
    </div>

    <div class="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <div class="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
        🚪
      </div>
      <h3 class="mt-3 text-sm font-semibold text-slate-900">Room Management</h3>
      <p class="mt-1 text-xs text-slate-500">
        Unit availability and tenant relationships will be managed here.
      </p>
    </div>
  </div>
</template>

