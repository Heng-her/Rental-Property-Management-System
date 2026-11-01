<script setup lang="ts">
import Sidebar from '~/components/layout/Sidebar.vue'
import Topbar from '~/components/layout/Topbar.vue'

const isMobileOpen = ref(false)
const isCollapsed = useState('smartrent_sidebar_collapsed', () => false)

onMounted(() => {
  const saved = localStorage.getItem('smartrent_sidebar_collapsed')
  if (saved !== null) {
    isCollapsed.value = saved === 'true'
  }
})

function toggleMobileSidebar() {
  isMobileOpen.value = !isMobileOpen.value
}

function closeMobileSidebar() {
  isMobileOpen.value = false
}

function toggleCollapse() {
  isCollapsed.value = !isCollapsed.value
  if (import.meta.client) {
    localStorage.setItem('smartrent_sidebar_collapsed', String(isCollapsed.value))
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 flex">
    <!-- Sidebar Navigation -->
    <Sidebar
      :is-open="isMobileOpen"
      :is-collapsed="isCollapsed"
      @close="closeMobileSidebar"
      @toggle-collapse="toggleCollapse"
    />

    <!-- Main Content Area with Dynamic Padding -->
    <div
      :class="[
        'flex-1 flex flex-col min-w-0 transition-all duration-300 ease-in-out',
        isCollapsed ? 'lg:pl-20' : 'lg:pl-64'
      ]"
    >
      <Topbar @toggle-sidebar="toggleMobileSidebar" />

      <main class="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <slot />
      </main>
    </div>
  </div>
</template>
