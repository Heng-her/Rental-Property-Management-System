<script setup lang="ts">
import { Menu, Bell, Search, Plus } from 'lucide-vue-next'

defineEmits<{
  (e: 'toggleSidebar'): void
}>()

const currentDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric'
}).format(new Date())
</script>

<template>
  <header class="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
    <div class="flex items-center gap-3">
      <!-- Mobile toggle button -->
      <button
        class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        @click="$emit('toggleSidebar')"
      >
        <Menu class="h-5 w-5" />
      </button>

      <div>
        <h2 class="text-lg font-bold text-slate-900 hidden sm:block">SmartRent Operations</h2>
        <p class="text-xs text-slate-500 hidden sm:block">{{ currentDate }}</p>
      </div>
    </div>

    <!-- Center/Right Actions -->
    <div class="flex items-center gap-3">
      <!-- Search input -->
      <div class="relative hidden md:block">
        <Search class="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          placeholder="Search properties, rooms, tenants..."
          class="w-64 rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none transition"
        />
      </div>

      <!-- New Property Button -->
      <NuxtLink
        to="/properties"
        class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
      >
        <Plus class="h-4 w-4" />
        <span>New Property</span>
      </NuxtLink>

      <!-- Notification button -->
      <button class="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 transition">
        <Bell class="h-5 w-5" />
        <span class="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500"></span>
      </button>

      <!-- User avatar -->
      <div class="h-8 w-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center font-semibold text-xs border border-emerald-200">
        PM
      </div>
    </div>
  </header>
</template>

