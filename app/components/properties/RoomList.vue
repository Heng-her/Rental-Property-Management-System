<script setup lang="ts">
import {
  Zap,
  Droplets,
  Edit,
  Trash2,
  ChevronRight,
  DoorOpen
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import AppAvatar from '~/components/ui/AppAvatar.vue'
import AppIcon from '~/components/ui/AppIcon.vue'
import RoomCard from '~/components/properties/RoomCard.vue'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  TableEmpty
} from '~/components/ui/table'

export interface RoomItem {
  id: string
  roomNumber: string
  floor: number
  type: string
  areaM2: number
  price: number
  status: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance' | 'Overdue'
  statusLabelKh: string
  imageUrl?: string
  tenantName?: string
  tenantPhone?: string
  tenantTelegram?: string
  contractEndDate?: string
  electricityReading: number
  waterReading: number
}

const props = withDefaults(
  defineProps<{
    rooms: RoomItem[]
    propertyId: string
    viewMode?: 'grid' | 'table'
  }>(),
  {
    viewMode: 'grid'
  }
)

const emit = defineEmits<{
  (e: 'edit', room: RoomItem): void
  (e: 'delete', room: RoomItem): void
  (e: 'copied', message: string): void
}>()

function getStatusConfig(status: string, fallbackLabel?: string) {
  switch (status) {
    case 'Available':
      return {
        label: fallbackLabel || 'ទំនេរ',
        badgeClass: 'bg-blue-50 text-blue-700 border-blue-200 shadow-2xs',
        dotClass: 'bg-blue-500',
        badgeVariant: 'outline' as const
      }
    case 'Occupied':
      return {
        label: fallbackLabel || 'ជួលរួច',
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 shadow-2xs',
        dotClass: 'bg-emerald-500',
        badgeVariant: 'outlineSuccess' as const
      }
    case 'Reserved':
      return {
        label: fallbackLabel || 'កក់ទុក',
        badgeClass: 'bg-purple-50 text-purple-700 border-purple-200 shadow-2xs',
        dotClass: 'bg-purple-500',
        badgeVariant: 'outline' as const
      }
    case 'Overdue':
      return {
        label: fallbackLabel || 'ហួសកំណត់',
        badgeClass: 'bg-rose-50 text-rose-700 border-rose-200 shadow-2xs',
        dotClass: 'bg-rose-500',
        badgeVariant: 'outlineDestructive' as const
      }
    case 'Maintenance':
    default:
      return {
        label: fallbackLabel || 'កំពុងជួសជុល',
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200 shadow-2xs',
        dotClass: 'bg-amber-500',
        badgeVariant: 'outlineWarning' as const
      }
  }
}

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
</script>

<template>
  <div>
    <!-- Rooms Grid Cards View (Desktop 3-4 cols, Tablet 2 cols, Mobile 1 col) -->
    <div
      v-if="viewMode === 'grid'"
      class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 items-stretch"
    >
      <RoomCard
        v-for="room in rooms"
        :key="room.id"
        :room="room"
        :property-id="propertyId"
        @edit="emit('edit', $event)"
        @delete="emit('delete', $event)"
        @copied="emit('copied', $event)"
      />

      <!-- Empty State for Grid -->
      <div
        v-if="rooms.length === 0"
        class="col-span-full rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center"
      >
        <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <DoorOpen class="h-6 w-6" />
        </div>
        <h3 class="mt-3 text-sm font-bold text-slate-800">គ្មានបន្ទប់ត្រូវបង្ហាញឡើយ</h3>
        <p class="mt-1 text-xs text-slate-500">សូមផ្លាស់ប្តូរលក្ខខណ្ឌស្វែងរក ឬបន្ថែមបន្ទប់ថ្មី។</p>
      </div>
    </div>

    <!-- Rooms Table View using Reusable Table Component -->
    <div v-else class="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
      <div class="overflow-x-auto">
        <Table>
          <TableHeader class="bg-slate-50/70">
            <TableRow class="border-b border-slate-200">
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">លេខបន្ទប់</TableHead>
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">ជាន់</TableHead>
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">ប្រភេទ &amp; ទំហំ</TableHead>
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">ស្ថានភាព</TableHead>
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">អ្នកជួលបច្ចុប្បន្ន</TableHead>
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">តម្លៃជួល</TableHead>
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">កុងទ័រ (ភ្លើង/ទឹក)</TableHead>
              <TableHead class="text-right text-xs font-semibold uppercase tracking-wider text-slate-500">សកម្មភាព</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="room in rooms" :key="room.id" class="hover:bg-slate-50/80 transition">
              <TableCell class="text-sm font-bold text-slate-900">
                <div class="flex items-center gap-2.5">
                  <div class="h-8 w-11 rounded-lg overflow-hidden bg-slate-100 shrink-0 border border-slate-200/80">
                    <img
                      v-if="room.imageUrl"
                      :src="room.imageUrl"
                      :alt="room.roomNumber"
                      class="h-full w-full object-cover"
                    />
                    <div v-else class="h-full w-full flex items-center justify-center text-slate-400 bg-slate-100">
                      <DoorOpen class="h-4 w-4" />
                    </div>
                  </div>
                  <NuxtLink :to="`/properties/${propertyId}/${room.id}`" class="hover:text-emerald-600 transition">
                    {{ room.roomNumber }}
                  </NuxtLink>
                </div>
              </TableCell>
              <TableCell class="text-sm text-slate-600">ជាន់ទី {{ room.floor }}</TableCell>
              <TableCell class="text-sm text-slate-600">{{ room.type }} ({{ room.areaM2 }}m²)</TableCell>
              <TableCell>
                <Badge
                  :variant="getStatusConfig(room.status).badgeVariant"
                  :class="getStatusConfig(room.status).badgeClass"
                  class="font-semibold text-xs py-0.5 px-2.5 gap-1.5"
                >
                  <span :class="['h-1.5 w-1.5 rounded-full shrink-0', getStatusConfig(room.status).dotClass]" />
                  {{ room.statusLabelKh }}
                </Badge>
              </TableCell>
              <TableCell class="text-sm text-slate-800">
                <div v-if="room.tenantName" class="flex items-center gap-2">
                  <AppAvatar :name="room.tenantName" size="xs" />
                  <span class="font-medium">{{ room.tenantName }}</span>
                  <a
                    v-if="room.tenantPhone || room.tenantTelegram"
                    :href="getTelegramUrl(room.tenantTelegram || room.tenantPhone)"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-600 hover:bg-sky-500 hover:text-white transition text-[11px] font-semibold shrink-0 shadow-2xs"
                    title="ទាក់ទងតាម Telegram"
                    @click.stop
                  >
                    <AppIcon name="telegram" class="h-3 w-3" />
                    <span>Telegram</span>
                  </a>
                </div>
                <span v-else class="text-slate-400">—</span>
              </TableCell>
              <TableCell class="text-sm font-bold text-slate-900">${{ room.price }}/ខែ</TableCell>
              <TableCell class="text-xs font-medium text-slate-600">
                ⚡ {{ room.electricityReading }} / 💧 {{ room.waterReading }}
              </TableCell>
              <TableCell class="text-right">
                <div class="flex items-center justify-end gap-1.5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    class="text-slate-400 hover:text-emerald-600 hover:bg-slate-100"
                    title="Edit Room"
                    @click="emit('edit', room)"
                  >
                    <Edit class="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    class="text-slate-400 hover:text-rose-600 hover:bg-slate-100"
                    title="Delete Room"
                    @click="emit('delete', room)"
                  >
                    <Trash2 class="h-3.5 w-3.5" />
                  </Button>
                  <NuxtLink
                    :to="`/properties/${propertyId}/${room.id}`"
                    class="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs sm:text-sm font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition"
                  >
                    លម្អិត
                  </NuxtLink>
                </div>
              </TableCell>
            </TableRow>
            <TableEmpty v-if="rooms.length === 0" :colspan="8" class="text-sm">
              គ្មានទិន្នន័យបន្ទប់ស្របតាមការស្វែងរកឡើយ
            </TableEmpty>
          </TableBody>
        </Table>
      </div>
    </div>
  </div>
</template>
