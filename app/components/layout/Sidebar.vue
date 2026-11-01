<script setup lang="ts">
import {
  LayoutDashboard,
  Building2,
  Users,
  FileText,
  Gauge,
  Receipt,
  CreditCard,
  Wrench,
  BarChart3,
  Settings,
  LogOut,
  X,
  Plus
} from 'lucide-vue-next'

const route = useRoute()

defineProps<{
  isOpen: boolean
}>()

defineEmits<{
  (e: 'close'): void
}>()

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Properties', path: '/properties', icon: Building2 },
  { label: 'Tenants', path: '/tenants', icon: Users },
  { label: 'Contracts', path: '/contracts', icon: FileText },
  { label: 'Utilities', path: '/utilities', icon: Gauge },
  { label: 'Invoices & Billing', path: '/invoices', icon: Receipt },
  { label: 'Payments', path: '/payments', icon: CreditCard },
  { label: 'Maintenance', path: '/maintenance', icon: Wrench },
  { label: 'Reports', path: '/reports', icon: BarChart3 },
  { label: 'Settings', path: '/settings', icon: Settings },
]

function isActive(path: string) {
  if (path === '/dashboard') {
    return route.path === '/dashboard'
  }
  return route.path.startsWith(path)
}
</script>

<template>
  <div>
    <!-- Mobile backdrop -->
    <div v-if="isOpen" class="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden" @click="$emit('close')" />

    <!-- Sidebar container -->
    <aside :class="[
      'fixed top-0 bottom-0 left-0 z-50 flex w-64 flex-col bg-slate-900 text-slate-100 transition-transform duration-300 ease-in-out lg:translate-x-0',
      isOpen ? 'translate-x-0' : '-translate-x-full'
    ]">
      <!-- Logo Header -->
      <div class="flex h-16 items-center justify-between px-6 border-b border-slate-800">
        <NuxtLink to="/dashboard" class="flex items-center gap-2">
          <div
            class="h-8 w-8 rounded-lg bg-emerald-500 text-slate-950 font-bold flex items-center justify-center text-lg">
            R
          </div>
          <span class="text-xl font-bold tracking-tight text-white">RentFlow</span>
        </NuxtLink>
        <button class="lg:hidden text-slate-400 hover:text-white" @click="$emit('close')">
          <X class="h-5 w-5" />
        </button>
      </div>

      <!-- Navigation links -->
      <nav class="flex-1 space-y-1 px-3 overflow-y-auto py-2">
        <NuxtLink v-for="item in navItems" :key="item.path" :to="item.path" :class="[
          'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
          isActive(item.path)
            ? 'bg-emerald-500 text-slate-950 font-semibold'
            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
        ]" @click="$emit('close')">
          <component :is="item.icon" class="h-4 w-4 shrink-0" />
          <span>{{ item.label }}</span>
        </NuxtLink>
      </nav>

      <!-- Bottom logout / back to home -->
      <div class="p-4 border-t border-slate-800 space-y-1">
        <NuxtLink to="/"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800 transition">
          <span>&larr; Public Home</span>
        </NuxtLink>
        <NuxtLink to="/login"
          class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-rose-400 hover:bg-rose-950/30 hover:text-rose-300 transition">
          <LogOut class="h-4 w-4" />
          <span>Sign Out</span>
        </NuxtLink>
      </div>
    </aside>
  </div>
</template>
