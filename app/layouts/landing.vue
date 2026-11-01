<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between">
    <header class="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-30">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <NuxtLink to="/" class="flex items-center gap-2">
          <div class="h-8 w-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-lg">
            R
          </div>
          <span class="text-xl font-bold tracking-tight text-slate-900">RentFlow</span>
        </NuxtLink>

        <nav class="flex items-center gap-4">
          <NuxtLink
            to="/login"
            class="text-sm font-medium text-slate-600 hover:text-slate-900 transition"
          >
            Sign In
          </NuxtLink>
          <NuxtLink
            to="/dashboard"
            class="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition"
          >
            Dashboard
          </NuxtLink>
        </nav>
      </div>
    </header>

    <div class="flex-1">
      <slot />
    </div>

    <footer class="border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
      <div class="mx-auto max-w-7xl px-6">
        &copy; {{ new Date().getFullYear() }} RentFlow. Property &amp; Rental Management System.
      </div>
    </footer>
  </div>
</template>

