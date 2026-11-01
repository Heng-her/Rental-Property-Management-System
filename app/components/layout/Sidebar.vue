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
  Home,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronsLeft,
  ChevronsRight
} from 'lucide-vue-next'
import AppLogo from '~/components/ui/AppLogo.vue'

const route = useRoute()
const { t } = useI18n()

defineProps<{
  isOpen: boolean
  isCollapsed?: boolean
}>()

defineEmits<{
  (e: 'close'): void
  (e: 'toggleCollapse'): void
}>()

const navItems = computed(() => [
  { label: t('nav.dashboard'), path: '/dashboard', icon: LayoutDashboard },
  { label: t('nav.properties'), path: '/properties', icon: Building2 },
  { label: t('nav.tenants'), path: '/tenants', icon: Users },
  { label: t('nav.contracts'), path: '/contracts', icon: FileText },
  { label: t('nav.utilities'), path: '/utilities', icon: Gauge },
  { label: t('nav.invoices'), path: '/invoices', icon: Receipt },
  { label: t('nav.payments'), path: '/payments', icon: CreditCard },
  { label: t('nav.maintenance'), path: '/maintenance', icon: Wrench },
  { label: t('nav.reports'), path: '/reports', icon: BarChart3 },
  { label: t('nav.settings'), path: '/settings', icon: Settings },
])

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
    <div
      v-if="isOpen"
      class="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm lg:hidden"
      @click="$emit('close')"
    />

    <!-- Sidebar container -->
    <aside
      :class="[
        'fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-slate-900 text-slate-100 transition-all duration-300 ease-in-out',
        isCollapsed ? 'lg:w-20' : 'lg:w-64',
        'w-64',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
    >
      <!-- Logo Header -->
      <div
        :class="[
          'flex h-16 items-center border-b border-slate-800 transition-all duration-300',
          isCollapsed ? 'justify-center px-2' : 'justify-between px-5'
        ]"
      >
        <AppLogo
          size="sm"
          light
          :show-text="!isCollapsed"
          to="/dashboard"
        />

        <!-- Desktop collapse button (visible on sidebar when expanded) -->
        <button
          v-if="!isCollapsed"
          type="button"
          class="hidden lg:flex items-center justify-center h-8 w-8 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          :title="t('nav.collapseSidebar')"
          @click="$emit('toggleCollapse')"
        >
          <PanelLeftClose class="h-4 w-4" />
        </button>

        <!-- Mobile drawer close button -->
        <button
          type="button"
          class="lg:hidden text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition"
          @click="$emit('close')"
        >
          <X class="h-5 w-5" />
        </button>
      </div>

      <!-- Quick Expand Button (only visible on sidebar when collapsed) -->
      <div v-if="isCollapsed" class="hidden lg:flex justify-center py-2 px-2 border-b border-slate-800/60">
        <button
          type="button"
          class="flex items-center justify-center h-8 w-8 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          :title="t('nav.expandSidebar')"
          @click="$emit('toggleCollapse')"
        >
          <PanelLeftOpen class="h-4 w-4" />
        </button>
      </div>

      <!-- Navigation links -->
      <nav class="flex-1 space-y-1.5 px-3 overflow-y-auto py-3">
        <NuxtLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          :title="item.label"
          :class="[
            'flex items-center rounded-lg transition-all group relative',
            isCollapsed ? 'justify-center p-2.5 my-1' : 'gap-3 px-3 py-2.5',
            isActive(item.path)
              ? 'bg-emerald-500 text-slate-950 font-semibold shadow-xs'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          ]"
          @click="$emit('close')"
        >
          <component :is="item.icon" class="h-5 w-5 shrink-0" />
          <span v-if="!isCollapsed" class="text-sm font-medium truncate">
            {{ item.label }}
          </span>

          <!-- Hover Tooltip in collapsed icon-only mode -->
          <div
            v-if="isCollapsed"
            class="pointer-events-none fixed left-20 ml-2 hidden lg:group-hover:flex items-center px-2.5 py-1 text-xs font-semibold text-white bg-slate-950 rounded-md shadow-xl border border-slate-700 whitespace-nowrap z-50"
          >
            {{ item.label }}
          </div>
        </NuxtLink>
      </nav>

      <!-- Bottom actions (Public Home & Sign Out) -->
      <div class="p-3 border-t border-slate-800 space-y-1">
        <!-- Public Home link -->
        <NuxtLink
          to="/"
          :title="t('nav.publicHome')"
          :class="[
            'flex items-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition group relative',
            isCollapsed ? 'justify-center p-2.5' : 'gap-3 px-3 py-2 text-xs'
          ]"
        >
          <Home class="h-4 w-4 shrink-0" />
          <span v-if="!isCollapsed" class="truncate">{{ t('nav.publicHome') }}</span>

          <div
            v-if="isCollapsed"
            class="pointer-events-none fixed left-20 ml-2 hidden lg:group-hover:flex items-center px-2.5 py-1 text-xs font-semibold text-white bg-slate-950 rounded-md shadow-xl border border-slate-700 whitespace-nowrap z-50"
          >
            {{ t('nav.publicHome') }}
          </div>
        </NuxtLink>

        <!-- Sign Out link -->
        <NuxtLink
          to="/login"
          :title="t('nav.signOut')"
          :class="[
            'flex items-center rounded-lg text-rose-400 hover:bg-rose-950/30 hover:text-rose-300 transition group relative',
            isCollapsed ? 'justify-center p-2.5' : 'gap-3 px-3 py-2 text-sm font-medium'
          ]"
        >
          <LogOut class="h-4 w-4 shrink-0" />
          <span v-if="!isCollapsed" class="truncate">{{ t('nav.signOut') }}</span>

          <div
            v-if="isCollapsed"
            class="pointer-events-none fixed left-20 ml-2 hidden lg:group-hover:flex items-center px-2.5 py-1 text-xs font-semibold text-rose-300 bg-slate-950 rounded-md shadow-xl border border-slate-700 whitespace-nowrap z-50"
          >
            {{ t('nav.signOut') }}
          </div>
        </NuxtLink>

        <!-- Collapse / Expand Toggle Button at Bottom -->
        <div class="pt-2 border-t border-slate-800/60 hidden lg:block">
          <button
            type="button"
            class="flex items-center justify-center w-full py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition gap-2"
            :title="isCollapsed ? t('nav.expandSidebar') : t('nav.collapseSidebar')"
            @click="$emit('toggleCollapse')"
          >
            <ChevronsRight v-if="isCollapsed" class="h-4 w-4" />
            <ChevronsLeft v-else class="h-4 w-4" />
            <span v-if="!isCollapsed">{{ t('nav.collapseSidebar') }}</span>
          </button>
        </div>
      </div>
    </aside>
  </div>
</template>
