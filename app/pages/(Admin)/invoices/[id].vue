<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

const route = useRoute()

useHead({
  title: `Invoice #${route.params.id} - SmartRent`
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <NuxtLink to="/invoices" class="text-xs font-medium text-emerald-600 hover:text-emerald-500">
          &larr; Back to Invoices
        </NuxtLink>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900 mt-2">
          Invoice Details
        </h1>
        <p class="text-xs text-slate-500">Invoice Number: {{ route.params.id }}</p>
      </div>
    </div>

    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p class="text-xs text-slate-500">Invoice line items, amounts, payment allocations, and receipt data will display here.</p>
    </div>
  </div>
</template>

