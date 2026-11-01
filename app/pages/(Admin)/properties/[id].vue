<script setup lang="ts">
definePageMeta({
  layout: 'admin'
})

const route = useRoute()

useHead({
  title: `Property Details #${route.params.id} - SmartRent`
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <NuxtLink to="/properties" class="text-xs font-medium text-emerald-600 hover:text-emerald-500">
          &larr; Back to Properties
        </NuxtLink>
        <h1 class="text-2xl font-bold tracking-tight text-slate-900 mt-2">
          Property Details
        </h1>
        <p class="text-xs text-slate-500">ID: {{ route.params.id }}</p>
      </div>
    </div>

    <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p class="text-xs text-slate-500">Property information, buildings, floors, and rooms will appear here.</p>
    </div>
  </div>
</template>

