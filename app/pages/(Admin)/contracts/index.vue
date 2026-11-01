<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Rental Contracts - SmartRent'
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Rental Contracts</h1>
        <p class="text-xs text-slate-500 mt-1">Manage lease agreements, deposits, rental periods, renewals, and terminations</p>
      </div>
      <button class="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition">
        + New Contract
      </button>
    </div>

    <div class="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <div class="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
        📑
      </div>
      <h3 class="mt-3 text-sm font-semibold text-slate-900">No active contracts</h3>
      <p class="mt-1 text-xs text-slate-500">
        Rental contracts connecting properties, rooms, and tenants will be managed here.
      </p>
    </div>
  </div>
</template>

