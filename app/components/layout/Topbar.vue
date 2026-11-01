<script setup lang="ts">
import { Menu, Bell, Search, Plus } from 'lucide-vue-next'

defineEmits<{
  (e: 'toggleSidebar'): void
}>()

const { t, locale, setLocale } = useI18n()

const formattedDate = computed(() => {
  const lang = locale.value === 'kh' ? 'km-KH' : 'en-US'
  try {
    return new Intl.DateTimeFormat(lang, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date())
  } catch {
    return new Date().toLocaleDateString()
  }
})
</script>

<template>
  <header class="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
    <div class="flex items-center gap-3">
      <!-- Mobile toggle button (only visible on small screens) -->
      <button
        type="button"
        class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
        @click="$emit('toggleSidebar')"
      >
        <Menu class="h-5 w-5" />
      </button>

      <div>
        <h2 class="text-base sm:text-lg font-bold text-slate-900 hidden sm:block">
          {{ t('header.title') }}
        </h2>
        <p class="text-xs text-slate-500 hidden sm:block">{{ formattedDate }}</p>
      </div>
    </div>

    <!-- Center/Right Actions -->
    <div class="flex items-center gap-2.5 sm:gap-3">
      <!-- Search input -->
      <div class="relative hidden md:block">
        <Search class="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          type="text"
          :placeholder="t('header.search')"
          class="w-56 lg:w-64 rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none transition"
        />
      </div>

      <!-- New Property Button -->
      <NuxtLink
        to="/properties"
        class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition"
      >
        <Plus class="h-4 w-4" />
        <span class="hidden sm:inline">{{ t('header.newProperty') }}</span>
      </NuxtLink>

      <!-- Language Switcher (Right of Header) -->
      <div class="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs font-medium">
        <button
          type="button"
          :class="[
            'px-2 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1',
            locale === 'kh'
              ? 'bg-white text-emerald-700 shadow-xs ring-1 ring-slate-200/50'
              : 'text-slate-600 hover:text-slate-900'
          ]"
          @click="setLocale('kh')"
        >
          <span>🇰🇭</span>
          <span>KH</span>
        </button>
        <button
          type="button"
          :class="[
            'px-2 py-1 rounded-md text-xs font-semibold transition-all flex items-center gap-1',
            locale === 'en'
              ? 'bg-white text-emerald-700 shadow-xs ring-1 ring-slate-200/50'
              : 'text-slate-600 hover:text-slate-900'
          ]"
          @click="setLocale('en')"
        >
          <span>🇬🇧</span>
          <span>EN</span>
        </button>
      </div>

      <!-- Notification button -->
      <button class="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 transition">
        <Bell class="h-5 w-5" />
        <span class="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500"></span>
      </button>
    </div>
  </header>
</template>
