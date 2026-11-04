<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  BedDouble,
  Layers,
  Maximize2,
  Phone,
  Calendar,
  ChevronRight,
  Edit,
  Trash2,
  MoreVertical,
  Copy,
  Gauge,
  Zap,
  Droplets,
  DoorOpen,
  Bed
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import AppAvatar from '~/components/ui/AppAvatar.vue'
import AppIcon from '~/components/ui/AppIcon.vue'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator
} from '~/components/ui/dropdown-menu'
import type { RoomItem } from './RoomList.vue'

const props = defineProps<{
  room: RoomItem
  propertyId: string
}>()

const emit = defineEmits<{
  (e: 'edit', room: RoomItem): void
  (e: 'delete', room: RoomItem): void
  (e: 'copied', message: string): void
}>()

const imageError = ref(false)

/**
 * Status colors aligned with strict design requirements:
 * - Available: Blue
 * - Occupied: Green
 * - Reserved: Purple
 * - Overdue: Red
 * - Maintenance: Orange
 */
const statusConfig = computed(() => {
  switch (props.room.status) {
    case 'Available':
      return {
        label: props.room.statusLabelKh || 'ទំនេរ',
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200/90 shadow-2xs',
        dotClass: 'bg-blue-500',
        badgeVariant: 'outline' as const
      }
    case 'Occupied':
      return {
        label: props.room.statusLabelKh || 'ជួលរួច',
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200/90 shadow-2xs',
        dotClass: 'bg-emerald-500',
        badgeVariant: 'outlineSuccess' as const
      }
    case 'Reserved':
      return {
        label: props.room.statusLabelKh || 'កក់ទុក',
        badgeClass: 'bg-purple-50 text-purple-700 border-purple-200/90 shadow-2xs',
        dotClass: 'bg-purple-500',
        badgeVariant: 'outline' as const
      }
    case 'Overdue':
      return {
        label: props.room.statusLabelKh || 'ហួសកំណត់',
        badgeClass: 'bg-rose-50 text-rose-700 border-rose-200/90 shadow-2xs',
        dotClass: 'bg-rose-500',
        badgeVariant: 'outlineDestructive' as const
      }
    case 'Maintenance':
    default:
      return {
        label: props.room.statusLabelKh || 'កំពុងជួសជុល',
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/90 shadow-2xs',
        dotClass: 'bg-amber-500',
        badgeVariant: 'outlineWarning' as const
      }
  }
})

function getTelegramUrl(phoneOrUsername?: string) {
  if (!phoneOrUsername) return '#'
  const clean = phoneOrUsername.trim().replace(/\s+/g, '')
  if (clean.startsWith('@')) {
    return `https://t.me/${clean.substring(1)}`
  }
  if (clean.startsWith('http://') || clean.startsWith('https://')) {
    return clean
  }
  let phone = clean.replace(/[^0-9+]/g, '')
  if (phone.startsWith('0')) {
    phone = '+855' + phone.substring(1)
  } else if (!phone.startsWith('+') && phone.length >= 8) {
    phone = '+' + phone
  }
  return `https://t.me/${phone}`
}

function handleCopy() {
  const details = `បន្ទប់ ${props.room.roomNumber} (ជាន់ទី ${props.room.floor}) - តម្លៃ: $${props.room.price}/ខែ, ប្រភេទ: ${props.room.type}, ស្ថានភាព: ${statusConfig.value.label}`
  if (navigator?.clipboard?.writeText) {
    navigator.clipboard.writeText(details)
    emit('copied', `បានចម្លងព័ត៌មានបន្ទប់ ${props.room.roomNumber} រួចរាល់!`)
  }
}
</script>

<template>
  <div
    class="group flex flex-col h-full rounded-2xl border border-slate-200/90 bg-white hover:border-emerald-500/40 hover:shadow-md transition-all duration-300 overflow-hidden">
    <!-- 1. Top 16:9 Thumbnail Image / Graceful Placeholder -->
    <div class="relative aspect-video w-full overflow-hidden bg-slate-100 select-none">
      <!-- Real Image if available -->
      <img v-if="room.imageUrl && !imageError" :src="room.imageUrl" :alt="'បន្ទប់ ' + room.roomNumber" loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        @error="imageError = true" />

      <!-- Graceful Architectural Placeholder when no image exists or error occurs -->
      <div v-else
        class="h-full w-full bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200/80 flex flex-col items-center justify-center relative p-3">
        <!-- Subtle blueprint grid texture -->
        <div
          class="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:12px_12px]" />

        <!-- Centered badge icon -->
        <div
          class="relative z-0 h-32 w-32 rounded-xl bg-white/90 shadow-2xs border border-slate-200/80 flex items-center justify-center text-slate-400 group-hover:text-emerald-600 transition-colors">
          <BedDouble v-if="room.type.toLowerCase().includes('bed')" class="h-24 w-24" />
          <DoorOpen v-else class="h-24 w-24" />
        </div>

        <span class="relative z-0 mt-1 text-[11px] font-semibold text-slate-500">
          {{ room.type }} • {{ room.areaM2 }}m²
        </span>
      </div>

      <!-- Top Overlay: Floor Indicator (Top Left) -->
      <div class="absolute top-2 left-2 z-10">
        <span
          class="inline-flex items-center gap-1 rounded-md bg-slate-900/75 backdrop-blur-xs px-2 py-0.5 text-[10px] font-semibold text-white shadow-xs">
          <Layers class="h-2.5 w-2.5 text-slate-300" />
          <span>ជាន់ទី {{ room.floor }}</span>
        </span>
      </div>

      <!-- Top Overlay: Status Badge (Top Right) -->
      <div class="absolute top-2 right-2 z-10">
        <Badge :class="statusConfig.badgeClass" class="px-2 py-0.5 font-semibold text-[11px] gap-1 shadow-xs">
          <span :class="['h-1.5 w-1.5 rounded-full shrink-0', statusConfig.dotClass]" />
          <span>{{ statusConfig.label }}</span>
        </Badge>
      </div>
    </div>

    <!-- 2. Compact Card Content Body (Tighter Y-spacing) -->
    <div class="flex flex-col flex-1 px-3.5 py-2 gap-2.5">
      <!-- Header Hierarchy & Compact Metadata Row -->
      <div class="space-y-0.5">
        <div class="flex items-center justify-between gap-2">
          <NuxtLink :to="`/properties/${propertyId}/${room.id}`"
            class="text-base sm:text-lg font-bold text-slate-900 hover:text-emerald-600 transition tracking-tight">
            បន្ទប់ {{ room.roomNumber }}
          </NuxtLink>

          <div class="flex items-baseline gap-1">
            <span class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900">${{ room.price }}</span>
            <span class="text-xs font-semibold text-slate-500">/ ខែ</span>
          </div>
        </div>

        <!-- Compact Metadata Row -->
        <div class="flex items-center gap-2 text-[11px] text-slate-500">
          <span class="inline-flex items-center gap-1 font-medium text-slate-600">
            <Layers class="h-3 w-3 text-slate-400" />
            ជាន់ទី {{ room.floor }}
          </span>
          <span class="text-slate-300">•</span>
          <span class="inline-flex items-center gap-1 font-medium text-slate-600">
            <Maximize2 class="h-3 w-3 text-slate-400" />
            {{ room.areaM2 }} m²
          </span>
          <span class="text-slate-300">•</span>
          <span class="inline-flex items-center gap-1 font-medium text-slate-600">
            <Bed class="h-3 w-3 text-slate-400" />
            {{ room.type }}
          </span>
        </div>
      </div>

      <!-- Redesigned Tenant Information Section (Compact Y-padding) -->
      <div class="flex-1">
        <!-- Tenant Exists -->
        <div v-if="room.tenantName"
          class="rounded-xl border border-slate-100 bg-slate-50/70 py-2 sm:py-2.5 flex items-center gap-2">
          <AppAvatar :name="room.tenantName" size="sm" class="shrink-0 ring-1 ring-slate-200" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-1">
              <span class="truncate font-bold text-slate-900 text-xs sm:text-sm" :title="room.tenantName">
                {{ room.tenantName }}
              </span>
              <!-- Telegram Action -->
              <a v-if="room.tenantPhone || room.tenantTelegram"
                :href="getTelegramUrl(room.tenantTelegram || room.tenantPhone)" target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-600 hover:bg-sky-600 hover:text-white border border-sky-100 transition text-[10px] font-semibold shrink-0 shadow-2xs"
                title="ទាក់ទងតាម Telegram" @click.stop>
                <AppIcon name="telegram" class="h-2.5 w-2.5" />
                <span>Telegram</span>
              </a>
            </div>

            <div class="mt-0.5 flex flex-wrap justify-between gap-x-2.5 gap-y-0.5 text-[11px] text-slate-500 w-full">
              <span class="inline-flex items-center gap-0.5 font-medium text-slate-700">
                <Phone class="h-2.5 w-2.5 text-slate-400" />
                {{ room.tenantPhone || '—' }}
              </span>
              <span class="inline-flex items-center gap-0.5 text-slate-500">
                <Calendar class="h-2.5 w-2.5 text-slate-400" />
                <span>ផុតកំណត់: {{ room.contractEndDate || '—' }}</span>
              </span>
            </div>
          </div>
        </div>

        <!-- Vacant / No Tenant State (Compact consistent height) -->
        <div v-else
          class="rounded-xl border border-dashed border-slate-200 bg-slate-50/40 p-2 flex items-center justify-center gap-1.5 text-xs text-slate-500 font-medium min-h-[48px]">
          <DoorOpen class="h-3.5 w-3.5 text-slate-400 shrink-0" />
          <span>គ្មានអ្នកជួលបច្ចុប្បន្ន (រួចរាល់សម្រាប់ជួល)</span>
        </div>
      </div>

      <!-- 3. Card Footer Actions (Tighter Top Margin & Padding) -->
      <div class="flex items-center justify-between gap-1.5">
        <div class="flex items-center gap-1.5 flex-1 min-w-0">
          <!-- Primary Action: View Details -->
          <Button variant="subtle-primary" size="sm" :to="`/properties/${propertyId}/${room.id}`">
            <span>មើលលម្អិត</span>
            <ChevronRight class="h-3.5 w-3.5 ml-0.5" />
          </Button>

          <!-- Secondary Action: Edit -->
          <Button type="button" variant="outline" size="sm" @click="emit('edit', room)">
            <Edit class="h-3.5 w-3.5 mr-1 text-slate-500" />
            <span>កែប្រែ</span>
          </Button>
        </div>

        <!-- More Menu -->
        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button type="button" variant="ghost" size="icon-xs"
              class="h-7.5 w-7.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg shrink-0"
              aria-label="សកម្មភាពបន្ថែម">
              <MoreVertical class="h-3.5 w-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" class="w-48">
            <DropdownMenuItem @click="handleCopy" class="gap-2 cursor-pointer text-xs">
              <Copy class="h-3.5 w-3.5 text-slate-400" />
              <span>ចម្លងព័ត៌មានបន្ទប់</span>
            </DropdownMenuItem>
            <DropdownMenuItem as-child>
              <NuxtLink :to="`/properties/${propertyId}/${room.id}?tab=meters`"
                class="gap-2 cursor-pointer text-xs flex items-center w-full">
                <Gauge class="h-3.5 w-3.5 text-slate-400" />
                <span>កត់ត្រាកុងទ័រទឹកភ្លើង</span>
              </NuxtLink>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem @click="emit('delete', room)"
              class="gap-2 cursor-pointer text-xs text-rose-600 focus:text-rose-600 focus:bg-rose-50">
              <Trash2 class="h-3.5 w-3.5 text-rose-500" />
              <span>លុបបន្ទប់</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  </div>
</template>
