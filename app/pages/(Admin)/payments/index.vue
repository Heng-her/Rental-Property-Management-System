<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

useHead({
  title: 'Payments - SmartRent'
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900">Payments &amp; Receipts</h1>
        <p class="text-xs text-slate-500 mt-1">Record payments, allocate across invoices, and track payment methods (Cash, KHQR, ABA)</p>
      </div>
      <button class="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition">
        + Record Payment
      </button>
    </div>

    <div class="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <div class="mx-auto h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
        💳
      </div>
      <h3 class="mt-3 text-sm font-semibold text-slate-900">Payment Transactions</h3>
      <p class="mt-1 text-xs text-slate-500">
        Payment history, transaction references, and payment allocations will display here.
      </p>
    </div>
  </div>
</template>

