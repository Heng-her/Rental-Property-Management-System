<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Dashboard - SmartRent'
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p class="text-xs text-slate-500 mt-1">Overview of your rental properties and operational metrics</p>
      </div>
    </div>

    <!-- Metric Cards Preview / Module Anchor -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-xs font-medium text-slate-500">Total Properties</p>
        <p class="mt-2 text-2xl font-bold text-slate-900">—</p>
        <p class="mt-1 text-xs text-slate-400">All managed locations</p>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-xs font-medium text-slate-500">Occupancy Rate</p>
        <p class="mt-2 text-2xl font-bold text-slate-900">—</p>
        <p class="mt-1 text-xs text-slate-400">Occupied vs available units</p>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-xs font-medium text-slate-500">Monthly Revenue</p>
        <p class="mt-2 text-2xl font-bold text-slate-900">—</p>
        <p class="mt-1 text-xs text-slate-400">Invoiced rental amount</p>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-xs font-medium text-slate-500">Outstanding Balance</p>
        <p class="mt-2 text-2xl font-bold text-slate-900">—</p>
        <p class="mt-1 text-xs text-slate-400">Pending collections</p>
      </div>
    </div>
  </div>
</template>

