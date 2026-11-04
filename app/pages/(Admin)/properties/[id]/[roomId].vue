<script setup lang="ts">
import {
  ArrowLeft,
  FileText,
  Zap,
  Droplets,
  Receipt,
  CheckCircle2
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from '~/components/ui/table'
import RoomInvoiceDialog from '~/components/properties/RoomInvoiceDialog.vue'

definePageMeta({
  layout: 'admin'
})

const route = useRoute()
const propertyId = computed(() => (route.params.id as string) || 'prop-01')
const roomId = computed(() => (route.params.roomId as string) || 'room-101')

useHead({
  title: `Room Details #${roomId.value} - SmartRent`
})

// Room Mock Data
const room = ref({
  id: roomId.value,
  roomNumber: 'A-101',
  floor: 1,
  type: '1 Bed Studio',
  areaM2: 32,
  price: 250,
  deposit: 250,
  status: 'Occupied',
  statusLabelKh: 'ជួលរួច (Occupied)',
  furnished: 'Fully Furnished (ម៉ាស៊ីនត្រជាក់, គ្រែ, ទូទឹកកក, ម៉ាស៊ីនបោក)',
  notes: 'បន្ទប់បែរមុខទៅទិសខាងកើត ខ្យល់អាកាសល្អ',

  // Tenant & Contract
  tenant: {
    id: 't-101',
    name: 'ចាន់ សុខា (Chan Sokha)',
    phone: '098 765 432',
    email: 'sokha.chan@gmail.com',
    idCard: '010892910',
    emergencyContact: '012 334 455 (បងស្រី)',
    moveInDate: '01/01/2026',
    contractStart: '01/01/2026',
    contractEnd: '31/12/2026',
    status: 'Active'
  },

  // Utilities
  electricMeter: {
    meterNumber: 'EM-A101',
    prevReading: 1120,
    currentReading: 1240,
    unitPrice: 0.25
  },
  waterMeter: {
    meterNumber: 'WM-A101',
    prevReading: 295,
    currentReading: 310,
    unitPrice: 0.60
  },

  // Invoices
  invoices: [
    {
      id: 'INV-2026-10-001',
      period: 'តុលា 2026',
      issueDate: '01/10/2026',
      totalAmount: 289.00,
      status: 'Paid',
      statusLabel: 'បានទូទាត់រួច'
    },
    {
      id: 'INV-2026-09-001',
      period: 'កញ្ញា 2026',
      issueDate: '01/09/2026',
      totalAmount: 285.50,
      status: 'Paid',
      statusLabel: 'បានទូទាត់រួច'
    },
    {
      id: 'INV-2026-08-001',
      period: 'សីហា 2026',
      issueDate: '01/08/2026',
      totalAmount: 292.00,
      status: 'Paid',
      statusLabel: 'បានទូទាត់រួច'
    }
  ]
})

const electricUsage = computed(() => room.value.electricMeter.currentReading - room.value.electricMeter.prevReading)
const electricCost = computed(() => (electricUsage.value * room.value.electricMeter.unitPrice).toFixed(2))

const waterUsage = computed(() => room.value.waterMeter.currentReading - room.value.waterMeter.prevReading)
const waterCost = computed(() => (waterUsage.value * room.value.waterMeter.unitPrice).toFixed(2))

// Invoice Dialog & Toast state
const showInvoiceDialog = ref(false)
const toastMessage = ref<string | null>(null)

function showToast(message: string) {
  toastMessage.value = message
  setTimeout(() => {
    toastMessage.value = null
  }, 3000)
}

function handleGenerateInvoice() {
  showInvoiceDialog.value = false
  showToast(`បានចេញវិក្កយបត្រថ្មីសម្រាប់បន្ទប់ ${room.value.roomNumber} ជោគជ័យ!`)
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
  <div class="space-y-6">
    <!-- Breadcrumb & Top Bar -->
    <div class="flex items-center justify-between gap-2.5 sm:gap-3">
      <div class="flex items-center gap-1.5 sm:gap-2 min-w-0">
        <NuxtLink :to="`/properties/${propertyId}`"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-emerald-700 transition rounded-lg hover:bg-slate-100 px-2 py-1 shrink-0">
          <ArrowLeft class="h-4 w-4" />
          <span>ត្រឡប់</span>
        </NuxtLink>
        <span class="text-slate-300 shrink-0">/</span>
        <span class="text-sm font-bold text-slate-800 truncate">បន្ទប់ {{ room.roomNumber }}</span>
      </div>

      <!-- Quick Action Buttons -->
      <Button type="button" variant="primary" size="sm" class="shrink-0" @click="showInvoiceDialog = true">
        <Receipt class="h-4 w-4" />
        <span>ចេញវិក្កយបត្រ (Invoice)</span>
      </Button>
    </div>

    <!-- Room Hero Banner -->
    <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2.5">
            <h1 class="text-2xl sm:text-3xl font-bold text-slate-900">បន្ទប់ {{ room.roomNumber }}</h1>
            <Badge variant="outlineInfo" class="text-xs sm:text-sm font-semibold px-2.5 py-0.5">
              {{ room.statusLabelKh }}
            </Badge>
          </div>
          <p class="text-xs sm:text-sm text-slate-500 mt-1">
            ជាន់ទី {{ room.floor }} • {{ room.type }} • ទំហំ {{ room.areaM2 }}m²
          </p>
        </div>

        <div class="flex items-center gap-3">
          <div class="rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-2.5 text-center min-w-28">
            <div class="text-xs font-semibold text-emerald-700 uppercase tracking-wide">តម្លៃជួល/ខែ</div>
            <div class="text-xl sm:text-2xl font-bold text-emerald-700 mt-0.5">${{ room.price }}</div>
          </div>
          <div class="rounded-xl bg-slate-50 border border-slate-100 px-4 py-2.5 text-center min-w-28">
            <div class="text-xs font-semibold text-slate-500 uppercase tracking-wide">ប្រាក់កក់ (Deposit)</div>
            <div class="text-xl sm:text-2xl font-bold text-slate-800 mt-0.5">${{ room.deposit }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 2 Column Layout: Details & Contract -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left 2 Cols: Contract & Utilities & Invoices -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Current Contract -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-slate-100">
            <div class="flex items-center gap-2">
              <FileText class="h-4 w-4 text-emerald-600" />
              <h2 class="text-base font-bold text-slate-900">កិច្ចសន្យាជួលបច្ចុប្បន្ន (Active Contract)</h2>
            </div>
            <span class="rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              សកម្ម (Active)
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span class="text-xs text-slate-400">អ្នកជួល៖</span>
              <div class="flex items-center gap-1.5 mt-0.5">
                <img
                  src="~/assets/icon/rental-profile.png"
                  alt="Tenant Profile"
                  class="h-4 w-4 shrink-0 rounded-full object-cover"
                />
                <p class="font-bold text-slate-900">{{ room.tenant.name }}</p>
              </div>
            </div>
            <div>
              <span class="text-xs text-slate-400">លេខទូរស័ព្ទ៖</span>
              <div class="flex items-center gap-2 mt-0.5">
                <p class="font-bold text-slate-900">{{ room.tenant.phone }}</p>
                <a
                  :href="getTelegramUrl(room.tenant.phone)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-sky-50 text-sky-600 hover:bg-sky-500 hover:text-white transition text-xs font-semibold shrink-0 shadow-2xs"
                  title="ទាក់ទងតាម Telegram"
                >
                  <AppIcon name="telegram" class="h-3.5 w-3.5" />
                  <span>Telegram</span>
                </a>
              </div>
            </div>
            <div>
              <span class="text-xs text-slate-400">រយៈពេលកិច្ចសន្យា៖</span>
              <p class="font-semibold text-slate-800 mt-0.5">
                {{ room.tenant.contractStart }} — {{ room.tenant.contractEnd }}
              </p>
            </div>
            <div>
              <span class="text-xs text-slate-400">ថ្ងៃចូលស្នាក់នៅ៖</span>
              <p class="font-semibold text-slate-800 mt-0.5">{{ room.tenant.moveInDate }}</p>
            </div>
          </div>
        </div>

        <!-- Utility Meters -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 class="text-base font-bold text-slate-900">កុងទ័រទឹកភ្លើងប្រចាំបន្ទប់ (Utility Meters)</h2>
            <Button type="button" variant="link" size="sm" class="text-sm font-semibold text-emerald-600 p-0 h-auto">
              + កត់ត្រាលេខកុងទ័រថ្មី
            </Button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <!-- Electricity -->
            <div class="rounded-xl border border-amber-100 bg-amber-50/40 p-4 space-y-2.5 text-xs sm:text-sm">
              <div class="flex items-center justify-between">
                <span class="font-bold text-slate-900 flex items-center gap-1.5">
                  <Zap class="h-4 w-4 text-amber-500" />
                  <span>អគ្គិសនី (Electricity)</span>
                </span>
                <span class="text-xs text-slate-500 font-mono">{{ room.electricMeter.meterNumber }}</span>
              </div>
              <div class="grid grid-cols-3 gap-2 pt-2 border-t border-amber-100/60 text-center">
                <div>
                  <div class="text-xs text-slate-400">លេខចាស់</div>
                  <div class="text-sm font-bold text-slate-700 mt-0.5">{{ room.electricMeter.prevReading }}</div>
                </div>
                <div>
                  <div class="text-xs text-slate-400">លេខថ្មី</div>
                  <div class="text-sm font-bold text-slate-900 mt-0.5">{{ room.electricMeter.currentReading }}</div>
                </div>
                <div>
                  <div class="text-xs text-amber-600 font-semibold">ប្រើប្រាស់</div>
                  <div class="text-sm font-bold text-amber-700 mt-0.5">{{ electricUsage }} kWh (${{ electricCost }})
                  </div>
                </div>
              </div>
            </div>

            <!-- Water -->
            <div class="rounded-xl border border-sky-100 bg-sky-50/40 p-4 space-y-2.5 text-xs sm:text-sm">
              <div class="flex items-center justify-between">
                <span class="font-bold text-slate-900 flex items-center gap-1.5">
                  <Droplets class="h-4 w-4 text-sky-500" />
                  <span>ទឹកស្អាត (Water)</span>
                </span>
                <span class="text-xs text-slate-500 font-mono">{{ room.waterMeter.meterNumber }}</span>
              </div>
              <div class="grid grid-cols-3 gap-2 pt-2 border-t border-sky-100/60 text-center">
                <div>
                  <div class="text-xs text-slate-400">លេខចាស់</div>
                  <div class="text-sm font-bold text-slate-700 mt-0.5">{{ room.waterMeter.prevReading }}</div>
                </div>
                <div>
                  <div class="text-xs text-slate-400">លេខថ្មី</div>
                  <div class="text-sm font-bold text-slate-900 mt-0.5">{{ room.waterMeter.currentReading }}</div>
                </div>
                <div>
                  <div class="text-xs text-sky-600 font-semibold">ប្រើប្រាស់</div>
                  <div class="text-sm font-bold text-sky-700 mt-0.5">{{ waterUsage }} m³ (${{ waterCost }})</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Invoices History -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
          <div class="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 class="text-base font-bold text-slate-900">ប្រវត្តិវិក្កយបត្រ (Billing History)</h2>
            <NuxtLink to="/invoices" class="text-sm font-semibold text-emerald-600 hover:underline">
              មើលទាំងអស់ &rarr;
            </NuxtLink>
          </div>

          <div class="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow class="border-b border-slate-100">
                  <TableHead class="text-slate-500 uppercase text-xs font-semibold py-2.5">លេខវិក្កយបត្រ</TableHead>
                  <TableHead class="text-slate-500 uppercase text-xs font-semibold py-2.5">ខែ / ឆ្នាំ</TableHead>
                  <TableHead class="text-slate-500 uppercase text-xs font-semibold py-2.5">កាលបរិច្ឆេទចេញ</TableHead>
                  <TableHead class="text-slate-500 uppercase text-xs font-semibold py-2.5 text-right">ទឹកប្រាក់សរុប
                  </TableHead>
                  <TableHead class="text-slate-500 uppercase text-xs font-semibold py-2.5 text-right">ស្ថានភាព
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow v-for="inv in room.invoices" :key="inv.id" class="border-b border-slate-100 text-sm">
                  <TableCell class="py-3 font-mono text-slate-800 font-semibold">{{ inv.id }}</TableCell>
                  <TableCell class="py-3 text-slate-700">{{ inv.period }}</TableCell>
                  <TableCell class="py-3 text-slate-500">{{ inv.issueDate }}</TableCell>
                  <TableCell class="py-3 text-right font-bold text-slate-900">${{ inv.totalAmount.toFixed(2) }}
                  </TableCell>
                  <TableCell class="py-3 text-right">
                    <Badge variant="outlineSuccess" class="text-xs py-0.5 px-2.5 font-semibold">
                      {{ inv.statusLabel }}
                    </Badge>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      <!-- Right 1 Col: Tenant Profile & Room Info -->
      <div class="space-y-6">
        <!-- Tenant Card -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
          <h3 class="text-base font-bold text-slate-900 pb-2 border-b border-slate-100">
            ព័ត៌មានអ្នកជួល (Tenant Profile)
          </h3>
          <div class="flex items-center gap-3">
            <img
              src="~/assets/icon/rental-profile.png"
              alt="Tenant Profile"
              class="h-12 w-12 rounded-full object-cover border border-slate-100 shadow-2xs"
            />
            <div>
              <h4 class="font-bold text-slate-900 text-base">{{ room.tenant.name }}</h4>
              <p class="text-sm text-slate-500">{{ room.tenant.phone }}</p>
            </div>
          </div>

          <div class="space-y-2 text-sm pt-2">
            <div class="flex justify-between py-1 border-b border-slate-50">
              <span class="text-xs text-slate-400">អត្តសញ្ញាណប័ណ្ណ៖</span>
              <span class="font-medium text-slate-800">{{ room.tenant.idCard }}</span>
            </div>
            <div class="flex justify-between py-1 border-b border-slate-50">
              <span class="text-xs text-slate-400">អ៊ីមែល៖</span>
              <span class="font-medium text-slate-800">{{ room.tenant.email }}</span>
            </div>
            <div class="flex justify-between py-1 border-b border-slate-50">
              <span class="text-xs text-slate-400">ទាក់ទងបន្ទាន់៖</span>
              <span class="font-medium text-slate-800">{{ room.tenant.emergencyContact }}</span>
            </div>
          </div>
        </div>

        <!-- Room Specs Card -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3 text-sm">
          <h3 class="text-base font-bold text-slate-900 pb-2 border-b border-slate-100">
            គ្រឿងសង្ហារិម &amp; សម្ភារៈ
          </h3>
          <p class="text-slate-600 leading-relaxed">{{ room.furnished }}</p>
          <div class="pt-2 border-t border-slate-100 text-xs text-slate-400">
            {{ room.notes }}
          </div>
        </div>
      </div>
    </div>

    <!-- Invoice Preview & Generate Dialog -->
    <RoomInvoiceDialog v-model:open="showInvoiceDialog" :room-number="room.roomNumber" :room-price="room.price"
      :electric-usage="electricUsage" :electric-cost="electricCost" :water-usage="waterUsage" :water-cost="waterCost"
      @generate="handleGenerateInvoice" />

    <!-- Toast Notification -->
    <div v-if="toastMessage"
      class="fixed bottom-6 right-6 z-50 bg-emerald-700 text-white px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-semibold animate-in fade-in slide-in-from-bottom-2 duration-200">
      <CheckCircle2 class="h-4 w-4 text-emerald-200" />
      <span>{{ toastMessage }}</span>
    </div>
  </div>
</template>
