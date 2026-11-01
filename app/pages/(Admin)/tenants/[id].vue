<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

const route = useRoute()

useHead({
  title: `Tenant Profile #${route.params.id} - SmartRent`
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <NuxtLink to="/tenants" class="text-xs font-medium text-emerald-600 hover:text-emerald-500">
          &larr; Back to Tenants
        </NuxtLink>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900 mt-2">
          Tenant Profile
        </h1>
        <p class="text-xs text-slate-500">Tenant ID: {{ route.params.id }}</p>
      </div>
    </div>

    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p class="text-xs text-slate-500">Contact information, contract history, and invoice records will appear here.</p>
    </div>
  </div>
</template>

