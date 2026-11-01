<script setup lang="ts">
definePageMeta({
  layout: 'landing'
})

const { data: health, status } = await useFetch('/api/health')
</script>

<template>
  <main class="flex min-h-[calc(100vh-140px)] flex-col items-center justify-center p-6 text-center">
    <div class="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <div class="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
        <span class="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
        Foundation Ready
      </div>

      <h1 class="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        SmartRent
      </h1>
      <p class="mt-2 text-sm text-slate-600 sm:text-base">
        Property &amp; Rental Management System (Nuxt 4 + Vue 3 + Drizzle ORM + MySQL)
      </p>

      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <NuxtLink
          to="/login"
          class="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-emerald-700 transition"
        >
          Sign In
        </NuxtLink>
        <NuxtLink
          to="/dashboard"
          class="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 transition"
        >
          View Dashboard
        </NuxtLink>
      </div>

      <div class="mt-6 rounded-lg bg-slate-50 p-4 text-left border border-slate-100">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-medium uppercase tracking-wider text-slate-500">API Health Status</span>
          <span :class="status === 'success' ? 'text-emerald-600 font-semibold text-xs' : 'text-amber-600 font-semibold text-xs'">
            {{ status }}
          </span>
        </div>
        <pre class="overflow-x-auto text-xs text-slate-700 font-mono">{{ JSON.stringify(health, null, 2) }}</pre>
      </div>

      <div class="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500">
        <span class="rounded bg-slate-100 px-2 py-0.5">Nuxt 4</span>
        <span class="rounded bg-slate-100 px-2 py-0.5">Vue 3</span>
        <span class="rounded bg-slate-100 px-2 py-0.5">TypeScript</span>
        <span class="rounded bg-slate-100 px-2 py-0.5">Tailwind CSS</span>
        <span class="rounded bg-slate-100 px-2 py-0.5">Drizzle ORM</span>
        <span class="rounded bg-slate-100 px-2 py-0.5">MySQL</span>
        <span class="rounded bg-slate-100 px-2 py-0.5">Zod</span>
      </div>
    </div>
  </main>
</template>

