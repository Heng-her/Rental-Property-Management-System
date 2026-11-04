<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { ChevronRight } from '@lucide/vue'

export interface TabItem {
  value: string | number
  label: string
  icon?: any
  badge?: string | number
  disabled?: boolean
}

const props = withDefaults(
  defineProps<{
    modelValue: string | number
    items?: TabItem[]
    variant?: 'pill' | 'underline'
    size?: 'sm' | 'md'
    containerClass?: string
    scrollHint?: boolean
  }>(),
  {
    items: () => [],
    variant: 'pill',
    size: 'sm',
    containerClass: '',
    scrollHint: true
  }
)

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
  (e: 'change', value: string | number): void
}>()

const containerRef = ref<HTMLElement | null>(null)
const canScrollRight = ref(false)
const isNudging = ref(false)

function checkScroll() {
  if (!containerRef.value) return
  const { scrollLeft, scrollWidth, clientWidth } = containerRef.value
  canScrollRight.value = scrollWidth - (scrollLeft + clientWidth) > 8
}

function scrollRight() {
  if (!containerRef.value) return
  containerRef.value.scrollBy({ left: 140, behavior: 'smooth' })
}

function triggerNudge() {
  isNudging.value = true
  setTimeout(() => {
    isNudging.value = false
  }, 1400)
}

function selectTab(tab: TabItem) {
  if (tab.disabled) return
  emit('update:modelValue', tab.value)
  emit('change', tab.value)
}

onMounted(() => {
  nextTick(() => {
    checkScroll()
    if (typeof window !== 'undefined') {
      window.addEventListener('resize', checkScroll)
      // Trigger a gentle wiggle/nudge on mobile devices
      if (window.innerWidth < 768 && canScrollRight.value) {
        setTimeout(() => {
          triggerNudge()
        }, 500)
      }
    }
  })
})

onUnmounted(() => {
  if (typeof window !== 'undefined') {
    window.removeEventListener('resize', checkScroll)
  }
})
</script>

<template>
  <div class="relative w-full overflow-hidden">
    <!-- Scrollable Tab Container -->
    <div
      ref="containerRef"
      role="tablist"
      @scroll="checkScroll"
      :class="[
        'flex items-center gap-2 overflow-x-auto scrollbar-none scroll-smooth',
        isNudging ? 'animate-tab-nudge' : '',
        containerClass
      ]"
    >
      <template v-for="item in items" :key="item.value">
        <button
          type="button"
          role="tab"
          :aria-selected="modelValue === item.value"
          :disabled="item.disabled"
          @click="selectTab(item)"
          :class="[
            'inline-flex items-center gap-2 rounded-xl font-semibold transition cursor-pointer shrink-0 select-none',
            size === 'sm' ? 'px-3.5 py-2 text-xs' : 'px-4 py-2.5 text-sm',
            variant === 'pill' && (modelValue === item.value
              ? 'bg-emerald-600 text-white shadow-2xs'
              : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'),
            variant === 'underline' && (modelValue === item.value
              ? 'text-emerald-600 border-b-2 border-emerald-600 rounded-none pb-2'
              : 'text-slate-500 hover:text-slate-800 rounded-none pb-2'),
            item.disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : ''
          ]"
        >
          <!-- Custom Tab Item Slot -->
          <slot
            name="item"
            :item="item"
            :is-active="modelValue === item.value"
            :select="() => selectTab(item)"
          >
            <!-- Icon -->
            <slot
              name="icon"
              :item="item"
              :is-active="modelValue === item.value"
            >
              <component
                :is="item.icon"
                v-if="item.icon"
                class="h-4 w-4 shrink-0"
              />
            </slot>

            <!-- Label -->
            <slot
              name="label"
              :item="item"
              :is-active="modelValue === item.value"
            >
              <span>{{ item.label }}</span>
            </slot>

            <!-- Badge -->
            <slot
              name="badge"
              :item="item"
              :is-active="modelValue === item.value"
            >
              <span
                v-if="item.badge !== undefined && item.badge !== null"
                :class="[
                  'rounded-full px-1.5 py-0.2 text-[10px]',
                  modelValue === item.value
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-200 text-slate-700'
                ]"
              >
                {{ item.badge }}
              </span>
            </slot>
          </slot>
        </button>
      </template>
    </div>

    <!-- Mobile Scroll Cue: Right Gradient Fade + Wiggling Chevron Indicator -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-x-1"
      enter-to-class="opacity-100 translate-x-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="scrollHint && canScrollRight"
        class="md:hidden absolute right-0 top-0 bottom-0 flex items-center pr-1 pl-8 bg-gradient-to-l from-white via-white/80 to-transparent pointer-events-none"
        aria-hidden="true"
      >
        <button
          type="button"
          @click="scrollRight"
          class="pointer-events-auto inline-flex items-center justify-center h-6 w-6 rounded-full bg-emerald-50 text-emerald-600 shadow-xs border border-emerald-200/90 animate-wiggle-hint cursor-pointer active:scale-95 transition-transform"
          aria-label="រំកិលមើលថេបបន្ថែម"
          title="រំកិលមើលបន្ថែម"
        >
          <ChevronRight class="h-3.5 w-3.5" />
        </button>
      </div>
    </transition>
  </div>
</template>

<style scoped>
@keyframes tabNudge {
  0%, 100% {
    transform: translateX(0);
  }
  20% {
    transform: translateX(-12px);
  }
  40% {
    transform: translateX(6px);
  }
  60% {
    transform: translateX(-4px);
  }
  80% {
    transform: translateX(2px);
  }
}

.animate-tab-nudge {
  animation: tabNudge 1.3s cubic-bezier(0.25, 1, 0.5, 1);
}

@keyframes wiggleHint {
  0%, 100% {
    transform: translateX(0);
  }
  50% {
    transform: translateX(3px);
  }
}

.animate-wiggle-hint {
  animation: wiggleHint 1.1s ease-in-out infinite;
}
</style>
