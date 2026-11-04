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
  status: 'Available' | 'Occupied' | 'Reserved' | 'Maintenance'
  statusLabelKh: string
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
}>()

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
    <!-- Rooms Grid Cards View -->
    <div v-if="viewMode === 'grid'"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
      <div v-for="room in rooms" :key="room.id"
        class="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 hover:shadow-sm hover:border-emerald-500/30 transition-all duration-200">
        <!-- Card Header: Room Number, Floor, Status -->
        <div class="flex items-start justify-between gap-2">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-lg font-bold text-slate-900">{{ room.roomNumber }}</span>
              <span class="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
                ជាន់ទី {{ room.floor }}
              </span>
            </div>
            <div class="text-xs text-slate-500 mt-1">
              {{ room.type }} • {{ room.areaM2 }}m²
            </div>
          </div>

          <!-- Status Badge using Reusable Badge -->
          <Badge
            :variant="room.status === 'Available' ? 'outlineSuccess' : room.status === 'Occupied' ? 'outlineInfo' : room.status === 'Reserved' ? 'outlineWarning' : 'outlineDestructive'"
            class="gap-1.5 text-xs py-0.5 px-2.5 font-semibold shrink-0">
            <span :class="[
              'h-2 w-2 rounded-full',
              room.status === 'Available' ? 'bg-emerald-500' :
                room.status === 'Occupied' ? 'bg-sky-500' :
                  room.status === 'Reserved' ? 'bg-amber-500' : 'bg-rose-500'
            ]" />
            {{ room.statusLabelKh }}
          </Badge>
        </div>

        <!-- Price & Rental Status -->
        <div class="my-3 py-2 px-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between">
          <span class="text-xs sm:text-sm text-slate-600 font-medium">តម្លៃជួល/ខែ</span>
          <span class="text-base font-bold text-slate-900">${{ room.price }}</span>
        </div>

        <!-- Occupant / Tenant Details -->
        <div class="flex-1 space-y-2.5 text-xs">
          <div v-if="room.tenantName" class="rounded-xl border border-slate-100 p-2.5 sm:p-3 bg-white flex items-center gap-2.5">
            <img src="~/assets/icon/rental-profile.png" alt="Tenant Profile"
              class="h-8 w-8 shrink-0 rounded-full object-cover border border-slate-100 shadow-2xs" />
            <div class="flex-1 min-w-0 space-y-1">
              <div class="flex items-center justify-between gap-1.5">
                <span class="truncate font-semibold text-slate-900 text-sm">{{ room.tenantName }}</span>
                <!-- Telegram Button -->
                <a v-if="room.tenantPhone || room.tenantTelegram"
                  :href="getTelegramUrl(room.tenantTelegram || room.tenantPhone)" target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-sky-50 text-sky-600 hover:bg-sky-500 hover:text-white transition text-xs font-semibold shrink-0 shadow-2xs"
                  title="ទាក់ទងតាម Telegram" @click.stop>
                  <AppIcon name="telegram" class="h-3.5 w-3.5" />
                  <span>Telegram</span>
                </a>
              </div>
              <div class="flex items-center justify-between text-xs text-slate-600">
                <span class="font-medium text-slate-700">{{ room.tenantPhone || '—' }}</span>
                <span class="text-slate-400">ផុតកំណត់: {{ room.contractEndDate || '—' }}</span>
              </div>
            </div>
          </div>

          <div v-else
            class="rounded-xl border border-dashed border-slate-200 p-3 text-center text-xs text-slate-500 font-medium">
            គ្មានអ្នកជួលបច្ចុប្បន្ន (រួចរាល់សម្រាប់ជួល)
          </div>
        </div>

        <!-- Card Actions: Edit, Delete, View Detail -->
        <div class="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between">
          <div class="flex items-center gap-1">
            <Button type="button" variant="ghost" size="icon-xs"
              class="text-slate-400 hover:text-emerald-600 hover:bg-slate-100" title="Edit Room"
              @click="emit('edit', room)">
              <Edit class="h-3.5 w-3.5" />
            </Button>
            <Button type="button" variant="ghost" size="icon-xs"
              class="text-slate-400 hover:text-rose-600 hover:bg-slate-100" title="Delete Room"
              @click="emit('delete', room)">
              <Trash2 class="h-3.5 w-3.5" />
            </Button>
          </div>

          <NuxtLink :to="`/properties/${propertyId}/${room.id}`"
            class="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs sm:text-sm font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition shadow-2xs">
            <span>មើលលម្អិត</span>
            <ChevronRight class="h-3.5 w-3.5" />
          </NuxtLink>
        </div>
      </div>

      <!-- Empty State for Grid -->
      <div v-if="rooms.length === 0"
        class="col-span-full rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center">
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
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">ប្រភេទ &amp; ទំហំ
              </TableHead>
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">ស្ថានភាព</TableHead>
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">អ្នកជួលបច្ចុប្បន្ន
              </TableHead>
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">តម្លៃជួល</TableHead>
              <TableHead class="text-xs font-semibold uppercase tracking-wider text-slate-500">កុងទ័រ (ភ្លើង/ទឹក)
              </TableHead>
              <TableHead class="text-right text-xs font-semibold uppercase tracking-wider text-slate-500">សកម្មភាព
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow v-for="room in rooms" :key="room.id" class="hover:bg-slate-50/80 transition">
              <TableCell class="text-sm font-bold text-slate-900">
                <NuxtLink :to="`/properties/${propertyId}/${room.id}`" class="hover:text-emerald-600 transition">
                  {{ room.roomNumber }}
                </NuxtLink>
              </TableCell>
              <TableCell class="text-sm text-slate-600">ជាន់ទី {{ room.floor }}</TableCell>
              <TableCell class="text-sm text-slate-600">{{ room.type }} ({{ room.areaM2 }}m²)</TableCell>
              <TableCell>
                <Badge
                  :variant="room.status === 'Available' ? 'outlineSuccess' : room.status === 'Occupied' ? 'outlineInfo' : room.status === 'Reserved' ? 'outlineWarning' : 'outlineDestructive'"
                  class="font-semibold text-xs py-0.5 px-2.5">
                  {{ room.statusLabelKh }}
                </Badge>
              </TableCell>
              <TableCell class="text-sm text-slate-800">
                <div v-if="room.tenantName" class="flex items-center gap-2">
                  <img src="~/assets/icon/rental-profile.png" alt="Tenant Profile"
                    class="h-4 w-4 shrink-0 rounded-full object-cover" />
                  <span class="font-medium">{{ room.tenantName }}</span>
                  <a v-if="room.tenantPhone || room.tenantTelegram"
                    :href="getTelegramUrl(room.tenantTelegram || room.tenantPhone)" target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-sky-50 text-sky-600 hover:bg-sky-500 hover:text-white transition text-[11px] font-semibold shrink-0 shadow-2xs"
                    title="ទាក់ទងតាម Telegram" @click.stop>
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
                  <Button type="button" variant="ghost" size="icon-xs"
                    class="text-slate-400 hover:text-emerald-600 hover:bg-slate-100" title="Edit Room"
                    @click="emit('edit', room)">
                    <Edit class="h-3.5 w-3.5" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon-xs"
                    class="text-slate-400 hover:text-rose-600 hover:bg-slate-100" title="Delete Room"
                    @click="emit('delete', room)">
                    <Trash2 class="h-3.5 w-3.5" />
                  </Button>
                  <NuxtLink :to="`/properties/${propertyId}/${room.id}`"
                    class="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs sm:text-sm font-semibold text-emerald-700 hover:bg-emerald-600 hover:text-white transition">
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
