<script setup lang="ts">
import { ref, computed } from 'vue'
import {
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
import TelegramButton from '~/components/ui/TelegramButton.vue'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator
} from '~/components/ui/dropdown-menu'
import type { RoomItem } from './RoomList.vue'
import { getRoomIcon } from './roomIcons'

const props = defineProps<{
  room: RoomItem
  propertyId: string
}>()

const emit = defineEmits<{
  (e: 'edit', room: RoomItem): void
  (e: 'delete', room: RoomItem): void
  (e: 'copied', message: string): void
}>()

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

const { copy } = useCopy()

function handleCopy() {
  const details = `បន្ទប់ ${props.room.roomNumber} (ជាន់ទី ${props.room.floor}) - តម្លៃ: $${props.room.price}/ខែ, ប្រភេទ: ${props.room.type}, ស្ថានភាព: ${statusConfig.value.label}`
  copy(details, {
    onSuccess: () => emit('copied', `បានចម្លងព័ត៌មានបន្ទប់ ${props.room.roomNumber} រួចរាល់!`)
  })
}
</script>

<template>
  <div
    class="group flex flex-col h-full rounded-2xl border border-slate-200/90 bg-white hover:border-emerald-500/40 hover:shadow-md transition-all duration-300 overflow-hidden">
    <!-- 1. Top Modern Icon Header (No Image) -->
    <div
      class="relative h-28 sm:h-32 w-full overflow-hidden bg-gradient-to-br from-slate-50 via-emerald-50/20 to-slate-100/90 select-none flex items-center justify-center border-b border-slate-100">
      <!-- Subtle blueprint grid texture -->
      <div
        class="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#0f172a_1px,transparent_1px)] [background-size:12px_12px]" />

      <!-- Subtle ambient glowing accent -->
      <div
        class="absolute -top-10 -right-10 w-28 h-28 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

      <!-- Centered Room Icon Emblem -->
      <div
        class="relative z-0 h-13 w-13 sm:h-14 sm:w-14 rounded-2xl bg-white shadow-2xs border border-slate-200/90 flex items-center justify-center text-emerald-600 group-hover:scale-110 group-hover:border-emerald-400 group-hover:text-emerald-700 group-hover:shadow-md transition-all duration-300">
        <component :is="getRoomIcon(room.icon, room.type)" class="h-6 w-6 sm:h-7 sm:w-7" />
      </div>

      <!-- Top Overlay: Floor Indicator (Top Left) -->
      <div class="absolute top-2.5 left-2.5 z-10">
        <span
          class="inline-flex items-center gap-1 rounded-md bg-slate-900/75 backdrop-blur-xs px-2 py-0.5 text-[10px] font-semibold text-white shadow-xs">
          <Layers class="h-2.5 w-2.5 text-slate-300" />
          <span>ជាន់ទី {{ room.floor }}</span>
        </span>
      </div>

      <!-- Top Overlay: Status Badge (Top Right) -->
      <div class="absolute top-2.5 right-2.5 z-10">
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
          class="rounded-xl border border-slate-100 bg-slate-50/70 p-2 sm:p-2.5 flex items-center gap-2">
          <AppAvatar :name="room.tenantName" size="sm" class="shrink-0 ring-1 ring-slate-200" />
          <div class="flex-1 min-w-0">
            <div class="flex items-center justify-between gap-1">
              <span class="truncate font-bold text-slate-900 text-xs sm:text-sm" :title="room.tenantName">
                {{ room.tenantName }}
              </span>
              <!-- Telegram Action -->
              <TelegramButton :telegram="room.tenantTelegram" :phone="room.tenantPhone" size="xs" />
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

        <!-- Vacant / No Tenant State (Compact consistent height with distinct recognizable bg color) -->
        <div v-else
          :class="[
            'rounded-xl border p-2 flex items-center justify-center gap-1.5 text-xs font-semibold min-h-[48px] transition-colors',
            room.status === 'Maintenance'
              ? 'border-amber-200/90 bg-amber-50/90 text-amber-800'
              : room.status === 'Reserved'
                ? 'border-purple-200/90 bg-purple-50/90 text-purple-800'
                : 'border-blue-200/90 bg-blue-50/90 text-blue-700 shadow-2xs'
          ]">
          <span :class="[
            'h-1.5 w-1.5 rounded-full shrink-0',
            room.status === 'Maintenance' ? 'bg-amber-500' : room.status === 'Reserved' ? 'bg-purple-500' : 'bg-blue-500'
          ]" />
          <DoorOpen :class="[
            'h-3.5 w-3.5 shrink-0',
            room.status === 'Maintenance' ? 'text-amber-600' : room.status === 'Reserved' ? 'text-purple-600' : 'text-blue-600'
          ]" />
          <span>{{ room.status === 'Maintenance' ? 'កំពុងជួសជុល (មិនទាន់រួចរាល់សម្រាប់ជួល)' : 'គ្មានអ្នកជួលបច្ចុប្បន្ន (រួចរាល់សម្រាប់ជួល)' }}</span>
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
