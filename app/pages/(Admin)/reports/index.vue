<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Reports - SmartRent'
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Reports &amp; Analytics</h1>
        <p class="text-xs text-slate-500 mt-1">Financial performance, occupancy rates, utility revenue, and owner statements</p>
      </div>
      <button class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition">
        Export PDF / Excel
      </button>
    </div>

    <div class="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <div class="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
        📈
      </div>
      <h3 class="mt-3 text-sm font-semibold text-slate-900">Financial &amp; Occupancy Reports</h3>
      <p class="mt-1 text-xs text-slate-500">
        Aggregated rental revenue, expenses, net income, and owner statements will display here.
      </p>
    </div>
  </div>
</template>

