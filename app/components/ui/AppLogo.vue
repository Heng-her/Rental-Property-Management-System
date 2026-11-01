<script setup lang="ts">
interface Props {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  showText?: boolean
  light?: boolean
  to?: string | null
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  showText: false,
  light: false,
  to: '/'
})

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'xs':
      return {
        icon: 'h-6 w-6',
        text: 'text-sm'
      }
    case 'sm':
      return {
        icon: 'h-8 w-8',
        text: 'text-base'
      }
    case 'lg':
      return {
        icon: 'h-14 w-14',
        text: 'text-2xl'
      }
    case 'xl':
      return {
        icon: 'h-20 w-20',
        text: 'text-3xl'
      }
    case 'md':
    default:
      return {
        icon: 'h-10 w-10',
        text: 'text-xl'
      }
  }
})
</script>

<template>
  <component
    :is="to ? 'NuxtLink' : 'div'"
    :to="to || undefined"
    class="inline-flex items-center gap-3 select-none transition-transform hover:scale-105 duration-200"
  >
    <!-- Vector Rental Tag + House Silhouette Logo Mark (Icon Only) -->
    <div :class="[sizeClasses.icon, 'relative shrink-0 flex items-center justify-center']">
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        class="h-full w-full drop-shadow-sm"
      >
        <defs>
          <linearGradient id="rf-logo-tag-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#10B981" />
            <stop offset="100%" stop-color="#0284C7" />
          </linearGradient>
          <linearGradient id="rf-logo-ring-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#94A3B8" />
            <stop offset="100%" stop-color="#F8FAFC" />
          </linearGradient>
        </defs>

        <!-- Key Ring Loop -->
        <path
          d="M 64 26 C 72 14, 86 16, 88 28 C 90 40, 76 46, 68 34"
          fill="none"
          stroke="url(#rf-logo-ring-grad)"
          stroke-width="4"
          stroke-linecap="round"
        />

        <!-- Rental Tag Group Tilted at -35deg -->
        <g transform="translate(46, 54) rotate(-35) translate(-27, -35)">
          <!-- Tag Body -->
          <path
            d="M 16 2 
               L 38 2 
               Q 42 2, 45 6
               L 52 18
               Q 54 22, 54 26
               L 54 62
               Q 54 68, 48 68
               L 6 68
               Q 0 68, 0 62
               L 0 26
               Q 0 22, 2 18
               L 9 6
               Q 12 2, 16 2 Z"
            fill="url(#rf-logo-tag-grad)"
          />

          <!-- Eyelet Hole -->
          <circle cx="27" cy="12" r="5" :fill="light ? '#0F172A' : '#FFFFFF'" />
          <circle
            cx="27"
            cy="12"
            r="5"
            fill="none"
            stroke="#FFFFFF"
            stroke-width="1.5"
            stroke-opacity="0.6"
          />

          <!-- House Cutout (White) -->
          <!-- Roof -->
          <path
            d="M 27 24 L 8 40 L 13 40 L 13 41 L 41 41 L 41 40 L 46 40 Z"
            fill="#FFFFFF"
          />
          <!-- Chimney -->
          <rect x="35" y="27" width="4" height="8" rx="0.5" fill="#FFFFFF" />
          <!-- House Main Body -->
          <rect x="13" y="40" width="28" height="22" fill="#FFFFFF" />
          <!-- Window 4-panes -->
          <rect x="23" y="44" width="3.5" height="3.5" rx="0.5" fill="#059669" />
          <rect x="27.5" y="44" width="3.5" height="3.5" rx="0.5" fill="#059669" />
          <rect x="23" y="48.5" width="3.5" height="3.5" rx="0.5" fill="#059669" />
          <rect x="27.5" y="48.5" width="3.5" height="3.5" rx="0.5" fill="#059669" />
          <!-- Doorway with rounded top -->
          <path d="M 23 62 L 23 56 Q 27 54, 31 56 L 31 62 Z" fill="#059669" />
        </g>
      </svg>
    </div>

    <!-- Optional Brand Text (Only if showText is explicitly enabled) -->
    <div v-if="showText" class="flex flex-col leading-none">
      <span
        :class="[
          sizeClasses.text,
          'font-extrabold tracking-tight',
          light ? 'text-white' : 'text-slate-900'
        ]"
      >
        Smart<span class="text-emerald-500">Rent</span>
      </span>
    </div>
  </component>
</template>
