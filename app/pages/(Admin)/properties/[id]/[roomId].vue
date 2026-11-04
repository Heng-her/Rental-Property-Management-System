<script setup lang="ts">
import {
  ArrowLeft,
  FileText,
  Zap,
  Droplets,
  Receipt,
} from '@lucide/vue'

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

// Simple dialog state
const showInvoiceDialog = ref(false)
</script>

<template>
  <div class="space-y-6">
    <!-- Breadcrumb & Top Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div class="flex items-center gap-2">
        <NuxtLink :to="`/properties/${propertyId}`"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-emerald-700 transition rounded-lg hover:bg-slate-100 px-2 py-1">
          <ArrowLeft class="h-4 w-4" />
          <span>ត្រឡប់ទៅកាន់បញ្ជីបន្ទប់</span>
        </NuxtLink>
        <span class="text-slate-300">/</span>
        <span class="text-xs font-bold text-slate-800">បន្ទប់ {{ room.roomNumber }}</span>
      </div>

      <!-- Quick Action Buttons -->
      <div class="flex items-center gap-2">
        <button type="button" @click="showInvoiceDialog = true"
          class="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-emerald-700 transition cursor-pointer">
          <Receipt class="h-4 w-4" />
          <span>ចេញវិក្កយបត្រ (Invoice)</span>
        </button>
      </div>
    </div>

    <!-- Room Hero Banner -->
    <div class="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div class="flex items-center gap-2.5">
            <h1 class="text-2xl font-bold text-slate-900">បន្ទប់ {{ room.roomNumber }}</h1>
            <span class="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-bold text-sky-700 ring-1 ring-sky-600/20">
              {{ room.statusLabelKh }}
            </span>
          </div>
          <p class="text-xs text-slate-500 mt-1">
            ជាន់ទី {{ room.floor }} • {{ room.type }} • ទំហំ {{ room.areaM2 }}m²
          </p>
        </div>

        <div class="flex items-center gap-3">
          <div class="rounded-xl bg-emerald-50 border border-emerald-100 px-4 py-2.5 text-center">
            <div class="text-[10px] font-semibold text-emerald-700 uppercase">តម្លៃជួល/ខែ</div>
            <div class="text-xl font-bold text-emerald-700">${{ room.price }}</div>
          </div>
          <div class="rounded-xl bg-slate-50 border border-slate-100 px-4 py-2.5 text-center">
            <div class="text-[10px] font-semibold text-slate-500 uppercase">ប្រាក់កក់ (Deposit)</div>
            <div class="text-xl font-bold text-slate-800">${{ room.deposit }}</div>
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
              <h2 class="text-sm font-bold text-slate-900">កិច្ចសន្យាជួលបច្ចុប្បន្ន (Active Contract)</h2>
            </div>
            <span class="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              សកម្ម (Active)
            </span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <span class="text-slate-400">អ្នកជួល៖</span>
              <p class="font-bold text-slate-900 mt-0.5">{{ room.tenant.name }}</p>
            </div>
            <div>
              <span class="text-slate-400">លេខទូរស័ព្ទ៖</span>
              <p class="font-bold text-slate-900 mt-0.5">{{ room.tenant.phone }}</p>
            </div>
            <div>
              <span class="text-slate-400">រយៈពេលកិច្ចសន្យា៖</span>
              <p class="font-semibold text-slate-800 mt-0.5">
                {{ room.tenant.contractStart }} — {{ room.tenant.contractEnd }}
              </p>
            </div>
            <div>
              <span class="text-slate-400">ថ្ងៃចូលស្នាក់នៅ៖</span>
              <p class="font-semibold text-slate-800 mt-0.5">{{ room.tenant.moveInDate }}</p>
            </div>
          </div>
        </div>

        <!-- Utility Meters -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
          <div class="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 class="text-sm font-bold text-slate-900">កុងទ័រទឹកភ្លើងប្រចាំបន្ទប់ (Utility Meters)</h2>
            <button class="text-xs font-semibold text-emerald-600 hover:underline">
              + កត់ត្រាលេខកុងទ័រថ្មី
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <!-- Electricity -->
            <div class="rounded-xl border border-amber-100 bg-amber-50/40 p-4 space-y-2 text-xs">
              <div class="flex items-center justify-between">
                <span class="font-bold text-slate-900 flex items-center gap-1.5">
                  <Zap class="h-4 w-4 text-amber-500" />
                  <span>អគ្គិសនី (Electricity)</span>
                </span>
                <span class="text-[10px] text-slate-500 font-mono">{{ room.electricMeter.meterNumber }}</span>
              </div>
              <div class="grid grid-cols-3 gap-2 pt-2 border-t border-amber-100/60 text-center">
                <div>
                  <div class="text-[10px] text-slate-400">លេខចាស់</div>
                  <div class="font-bold text-slate-700">{{ room.electricMeter.prevReading }}</div>
                </div>
                <div>
                  <div class="text-[10px] text-slate-400">លេខថ្មី</div>
                  <div class="font-bold text-slate-900">{{ room.electricMeter.currentReading }}</div>
                </div>
                <div>
                  <div class="text-[10px] text-amber-600 font-semibold">ប្រើប្រាស់</div>
                  <div class="font-bold text-amber-700">{{ electricUsage }} kWh (${{ electricCost }})</div>
                </div>
              </div>
            </div>

            <!-- Water -->
            <div class="rounded-xl border border-sky-100 bg-sky-50/40 p-4 space-y-2 text-xs">
              <div class="flex items-center justify-between">
                <span class="font-bold text-slate-900 flex items-center gap-1.5">
                  <Droplets class="h-4 w-4 text-sky-500" />
                  <span>ទឹកស្អាត (Water)</span>
                </span>
                <span class="text-[10px] text-slate-500 font-mono">{{ room.waterMeter.meterNumber }}</span>
              </div>
              <div class="grid grid-cols-3 gap-2 pt-2 border-t border-sky-100/60 text-center">
                <div>
                  <div class="text-[10px] text-slate-400">លេខចាស់</div>
                  <div class="font-bold text-slate-700">{{ room.waterMeter.prevReading }}</div>
                </div>
                <div>
                  <div class="text-[10px] text-slate-400">លេខថ្មី</div>
                  <div class="font-bold text-slate-900">{{ room.waterMeter.currentReading }}</div>
                </div>
                <div>
                  <div class="text-[10px] text-sky-600 font-semibold">ប្រើប្រាស់</div>
                  <div class="font-bold text-sky-700">{{ waterUsage }} m³ (${{ waterCost }})</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Invoices History -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3">
          <div class="flex items-center justify-between pb-3 border-b border-slate-100">
            <h2 class="text-sm font-bold text-slate-900">ប្រវត្តិវិក្កយបត្រ (Billing History)</h2>
            <NuxtLink to="/invoices" class="text-xs font-semibold text-emerald-600 hover:underline">
              មើលទាំងអស់ &rarr;
            </NuxtLink>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="text-slate-400 uppercase text-[10px] border-b border-slate-100">
                <tr>
                  <th class="py-2">លេខវិក្កយបត្រ</th>
                  <th class="py-2">ខែ / ឆ្នាំ</th>
                  <th class="py-2">កាលបរិច្ឆេទចេញ</th>
                  <th class="py-2 text-right">ទឹកប្រាក់សរុប</th>
                  <th class="py-2 text-right">ស្ថានភាព</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr v-for="inv in room.invoices" :key="inv.id">
                  <td class="py-2.5 font-mono text-slate-800 font-medium">{{ inv.id }}</td>
                  <td class="py-2.5 text-slate-700">{{ inv.period }}</td>
                  <td class="py-2.5 text-slate-500">{{ inv.issueDate }}</td>
                  <td class="py-2.5 text-right font-bold text-slate-900">${{ inv.totalAmount.toFixed(2) }}</td>
                  <td class="py-2.5 text-right">
                    <span class="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      {{ inv.statusLabel }}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Right 1 Col: Tenant Profile & Room Info -->
      <div class="space-y-6">
        <!-- Tenant Card -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-4">
          <h3 class="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
            ព័ត៌មានអ្នកជួល (Tenant Profile)
          </h3>
          <div class="flex items-center gap-3">
            <div
              class="h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-base">
              ស
            </div>
            <div>
              <h4 class="font-bold text-slate-900 text-sm">{{ room.tenant.name }}</h4>
              <p class="text-xs text-slate-500">{{ room.tenant.phone }}</p>
            </div>
          </div>

          <div class="space-y-2 text-xs pt-2">
            <div class="flex justify-between py-1 border-b border-slate-50">
              <span class="text-slate-400">អត្តសញ្ញាណប័ណ្ណ៖</span>
              <span class="font-medium text-slate-800">{{ room.tenant.idCard }}</span>
            </div>
            <div class="flex justify-between py-1 border-b border-slate-50">
              <span class="text-slate-400">អ៊ីមែល៖</span>
              <span class="font-medium text-slate-800">{{ room.tenant.email }}</span>
            </div>
            <div class="flex justify-between py-1 border-b border-slate-50">
              <span class="text-slate-400">ទាក់ទងបន្ទាន់៖</span>
              <span class="font-medium text-slate-800">{{ room.tenant.emergencyContact }}</span>
            </div>
          </div>
        </div>

        <!-- Room Specs Card -->
        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs space-y-3 text-xs">
          <h3 class="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
            គ្រឿងសង្ហារិម &amp; សម្ភារៈ
          </h3>
          <p class="text-slate-600 leading-relaxed">{{ room.furnished }}</p>
          <div class="pt-2 border-t border-slate-100 text-[11px] text-slate-400">
            {{ room.notes }}
          </div>
        </div>
      </div>
    </div>

    <!-- Simple Preview Invoice Dialog -->
    <div v-if="showInvoiceDialog"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-xs">
      <div class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-4">
        <h3 class="text-sm font-bold text-slate-900">ចេញវិក្កយបត្រថ្មីសម្រាប់បន្ទប់ {{ room.roomNumber }}</h3>
        <div class="space-y-2 text-xs">
          <div class="flex justify-between py-1 border-b">
            <span>ថ្លៃជួលបន្ទប់៖</span>
            <span class="font-bold">${{ room.price }}.00</span>
          </div>
          <div class="flex justify-between py-1 border-b">
            <span>ថ្លៃភ្លើង ({{ electricUsage }} kWh):</span>
            <span class="font-bold">${{ electricCost }}</span>
          </div>
          <div class="flex justify-between py-1 border-b">
            <span>ថ្លៃទឹក ({{ waterUsage }} m³):</span>
            <span class="font-bold">${{ waterCost }}</span>
          </div>
          <div class="flex justify-between py-2 text-sm font-bold text-emerald-700">
            <span>សរុបត្រូវទូទាត់៖</span>
            <span>${{ (room.price + Number(electricCost) + Number(waterCost)).toFixed(2) }}</span>
          </div>
        </div>
        <div class="flex justify-end gap-2 pt-2">
          <button @click="showInvoiceDialog = false"
            class="px-3 py-1.5 rounded-xl border text-xs font-semibold text-slate-700">
            បិទ
          </button>
          <button @click="showInvoiceDialog = false"
            class="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700">
            បង្កើតវិក្កយបត្រ (Generate)
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
