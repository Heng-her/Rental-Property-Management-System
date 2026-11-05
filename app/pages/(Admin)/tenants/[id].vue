<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  ArrowLeft,
  Phone,
  Mail,
  Calendar,
  DoorOpen,
  Building2,
  FileText,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Edit,
  DollarSign,
  Send,
  MapPin,
  Receipt,
  Download,
  AlertCircle
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import AppAvatar from '~/components/ui/AppAvatar.vue'
import TelegramButton from '~/components/ui/TelegramButton.vue'
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell
} from '~/components/ui/table'
import TenantDialog, { type TenantFormData } from '~/components/tenants/TenantDialog.vue'

definePageMeta({
  layout: 'admin'
})

const route = useRoute()
const tenantId = computed(() => String(route.params.id))

useHead({
  title: `ប្រវត្តិរូបអ្នកជួល #${tenantId.value} - SmartRent`
})

// Sample Tenant Detailed Record (matches tenant directory IDs)
const tenant = ref({
  id: tenantId.value || 't-101',
  name: 'សុខ ចាន់ដារ៉ា (Sok Chandara)',
  phone: '012 889 977',
  email: 'chandara.sok@gmail.com',
  gender: 'ប្រុស (Male)',
  address: 'ភូមិព្រែកតាពៅ សង្កាត់ដើមមៀន ក្រុងតាខ្មៅ ខេត្តកណ្តាល',
  propertyName: 'Whispering Pines Estate',
  propertyAddress: 'ផ្លូវ ៣១៥, សង្កាត់បឹងកក់ ២, ខណ្ឌទួលគោក, ភ្នំពេញ',
  roomNumber: 'A-101',
  floorNumber: 1,
  roomType: 'Studio Deluxe (32m²)',
  rentPrice: 280,
  depositAmount: 280,
  startDate: '2026-01-01',
  endDate: '2026-12-31',
  emergencyName: 'សុខ សុភា',
  emergencyPhone: '012 554 321',
  emergencyRelation: 'ឪពុក (Father)',
  status: 'Active' as 'Active' | 'Expiring' | 'Expired' | 'Pending'
})

// Historical Invoices of this tenant
const invoices = ref([
  {
    id: 'INV-2026-10',
    month: 'តុលា 2026',
    amount: 324.50,
    paidAmount: 324.50,
    dueDate: '05/11/2026',
    status: 'Paid',
    paidDate: '02/11/2026'
  },
  {
    id: 'INV-2026-09',
    month: 'កញ្ញា 2026',
    amount: 318.00,
    paidAmount: 318.00,
    dueDate: '05/10/2026',
    status: 'Paid',
    paidDate: '04/10/2026'
  },
  {
    id: 'INV-2026-08',
    month: 'សីហា 2026',
    amount: 312.20,
    paidAmount: 312.20,
    dueDate: '05/09/2026',
    status: 'Paid',
    paidDate: '03/09/2026'
  }
])

// Edit Tenant Dialog
const isEditModalOpen = ref(false)
const toastMessage = ref('')

function showToast(msg: string) {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = ''
  }, 3000)
}

function handleSaveTenant(payload: { data: TenantFormData; isEdit: boolean }) {
  tenant.value = {
    ...tenant.value,
    ...payload.data,
    gender: payload.data.gender === 'Female' ? 'ស្រី (Female)' : 'ប្រុស (Male)',
    address: payload.data.address || tenant.value.address,
    emergencyName: payload.data.emergencyName || tenant.value.emergencyName,
    emergencyPhone: payload.data.emergencyPhone || tenant.value.emergencyPhone,
    emergencyRelation: payload.data.emergencyRelation || tenant.value.emergencyRelation
  }
  showToast('បានកែប្រែព័ត៌មានអ្នកជួលដោយជោគជ័យ!')
}
</script>

<template>
  <div class="space-y-6 relative">
    <!-- Floating Toast Notification -->
    <transition enter-active-class="transform ease-out duration-300 transition"
      enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
      enter-to-class="translate-y-0 opacity-100 sm:translate-x-0" leave-active-class="transition ease-in duration-200"
      leave-from-class="opacity-100" leave-to-class="opacity-0">
      <div v-if="toastMessage"
        class="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 text-white px-4 py-3 shadow-xl border border-slate-800 text-xs font-semibold">
        <CheckCircle2 class="h-4 w-4 text-emerald-400 shrink-0" />
        <span>{{ toastMessage }}</span>
      </div>
    </transition>

    <!-- Top Navigation & Actions -->
    <div class="flex items-center justify-between gap-3">
      <NuxtLink to="/tenants"
        class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-emerald-700 transition rounded-lg hover:bg-slate-100 px-2.5 py-1.5 bg-white border border-slate-200/80 shadow-2xs">
        <ArrowLeft class="h-4 w-4" />
        <span>ត្រឡប់</span>
      </NuxtLink>

      <Button type="button" variant="primary" size="sm" @click="isEditModalOpen = true">
        <Edit class="h-4 w-4" />
        <span>កែប្រែព័ត៌មាន (Edit Profile)</span>
      </Button>
    </div>

    <!-- Tenant Header Profile Card -->
    <div class="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <AppAvatar size="2xl" :name="tenant.name"
            class="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl ring-4 ring-slate-100" />
          <div class="space-y-1">
            <div class="flex items-center gap-2 flex-wrap">
              <h1 class="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                {{ tenant.name }}
              </h1>
              <Badge variant="outlineSuccess">
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500 mr-1" />
                <span>កំពុងជួលសកម្ម (Active)</span>
              </Badge>
            </div>
            <p class="text-xs text-slate-500 flex items-center gap-2">
              <span>កូដអ្នកជួល៖ <strong class="text-slate-700">#{{ tenant.id }}</strong></span>
              <span class="text-slate-300">•</span>
              <span>ភេទ៖ {{ tenant.gender }}</span>
            </p>
          </div>
        </div>

        <div class="flex items-center gap-2 flex-wrap sm:flex-nowrap">
          <a :href="`tel:${tenant.phone}`">
            <Button variant="outline" size="sm" class="gap-1.5 text-slate-700">
              <Phone class="h-4 w-4 text-emerald-600" />
              <span>{{ tenant.phone }}</span>
            </Button>
          </a>
          <TelegramButton
            :phone="tenant.phone"
            size="sm"
            label="ទាក់ទងតាម Telegram"
            class="py-1.5 px-3 rounded-lg"
          />
        </div>
      </div>
    </div>

    <!-- Two-Column Layout: Details & Lease Contract -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left Column: Personal Information & Emergency Contact (1 col) -->
      <div class="space-y-6">
        <!-- Personal Details Box -->
        <div class="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs space-y-4">
          <h3
            class="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
            <FileText class="h-4 w-4 text-emerald-600" />
            <span>ព័ត៌មានផ្ទាល់ខ្លួន</span>
          </h3>

          <div class="space-y-3 text-xs">
            <div>
              <span class="text-slate-400 block text-[11px]">លេខទូរស័ព្ទចម្បង</span>
              <span class="font-semibold text-slate-800 text-sm">{{ tenant.phone }}</span>
            </div>

            <div>
              <span class="text-slate-400 block text-[11px]">អ៊ីមែល</span>
              <span class="font-medium text-slate-800">{{ tenant.email || '—' }}</span>
            </div>

            <div>
              <span class="text-slate-400 block text-[11px]">អាសយដ្ឋានអចិន្ត្រៃយ៍</span>
              <span class="font-medium text-slate-800 leading-relaxed">{{ tenant.address }}</span>
            </div>
          </div>
        </div>

        <!-- Emergency Contact Box -->
        <div class="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs space-y-4">
          <h3
            class="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2 border-b border-slate-100 pb-2">
            <ShieldAlert class="h-4 w-4 text-amber-600" />
            <span>ទំនាក់ទំនងពេលមានអាសន្ន</span>
          </h3>

          <div class="space-y-3 text-xs">
            <div>
              <span class="text-slate-400 block text-[11px]">ឈ្មោះអ្នកទំនាក់ទំនង</span>
              <span class="font-semibold text-slate-800 text-sm">{{ tenant.emergencyName }}</span>
            </div>

            <div>
              <span class="text-slate-400 block text-[11px]">ទំនាក់ទំនងត្រូវជា</span>
              <span class="font-medium text-slate-800">{{ tenant.emergencyRelation }}</span>
            </div>

            <div>
              <span class="text-slate-400 block text-[11px]">លេខទូរស័ព្ទបន្ទាន់</span>
              <a :href="`tel:${tenant.emergencyPhone}`" class="font-bold text-emerald-600 hover:underline">
                {{ tenant.emergencyPhone }}
              </a>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Current Active Lease & Room Details (2 cols) -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Current Lease Unit Box -->
        <div class="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-2xs space-y-5">
          <div class="flex items-center justify-between border-b border-slate-100 pb-3">
            <div class="flex items-center gap-2">
              <DoorOpen class="h-5 w-5 text-emerald-600" />
              <h3 class="text-sm font-bold text-slate-900 uppercase tracking-wider">
                ព័ត៌មានបន្ទប់ និងកិច្ចសន្យាជួលបច្ចុប្បន្ន
              </h3>
            </div>
            <span
              class="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
              កិច្ចសន្យាសកម្ម
            </span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <!-- Room Number -->
            <div class="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
              <span class="text-[11px] text-slate-400 font-medium block">បន្ទប់ជួល</span>
              <span class="text-base font-extrabold text-slate-900 mt-0.5 block">បន្ទប់ {{ tenant.roomNumber }}</span>
              <span class="text-[11px] text-slate-500">ជាន់ទី {{ tenant.floorNumber }}</span>
            </div>

            <!-- Rent Price -->
            <div class="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
              <span class="text-[11px] text-slate-400 font-medium block">ថ្លៃជួលប្រចាំខែ</span>
              <span class="text-base font-extrabold text-emerald-700 mt-0.5 block">${{ tenant.rentPrice }}.00</span>
              <span class="text-[11px] text-slate-500">ក្នុងមួយខែ</span>
            </div>

            <!-- Deposit -->
            <div class="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3">
              <span class="text-[11px] text-slate-400 font-medium block">ប្រាក់កក់ធានា</span>
              <span class="text-base font-extrabold text-slate-900 mt-0.5 block">${{ tenant.depositAmount }}.00</span>
              <span class="text-[11px] text-slate-500">កក់រួចរាល់</span>
            </div>
          </div>

          <!-- Property & Lease Duration Info -->
          <div class="space-y-3 text-xs text-slate-600 pt-2 border-t border-slate-100">
            <div class="flex items-center gap-2">
              <Building2 class="h-4 w-4 text-slate-400 shrink-0" />
              <span>អចលនទ្រព្យ៖ <strong class="text-slate-800">{{ tenant.propertyName }}</strong> ({{
                tenant.propertyAddress }})</span>
            </div>

            <div class="flex items-center gap-2">
              <Calendar class="h-4 w-4 text-slate-400 shrink-0" />
              <span>កាលបរិច្ឆេទកិច្ចសន្យា៖ <strong class="text-slate-800">{{ tenant.startDate }}</strong> ដល់ <strong
                  class="text-slate-800">{{ tenant.endDate }}</strong></span>
            </div>
          </div>
        </div>

        <!-- Invoices & Billing History Table -->
        <div class="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-2xs">
          <div class="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <Receipt class="h-4 w-4 text-slate-500" />
              <h3 class="text-sm font-bold text-slate-900">ប្រវត្តិវិក្កយបត្រ (Billing & Payment History)</h3>
            </div>
            <NuxtLink to="/invoices">
              <Button variant="ghost" size="xs" class="text-emerald-700 hover:text-emerald-800 font-medium">
                មើលវិក្កយបត្រទាំងអស់ &rarr;
              </Button>
            </NuxtLink>
          </div>

          <Table>
            <TableHeader>
              <TableRow class="bg-slate-50/80 hover:bg-slate-50/80">
                <TableHead class="text-xs font-bold text-slate-600 uppercase py-3 pl-4 sm:pl-5">លេខវិក្កយបត្រ
                </TableHead>
                <TableHead class="text-xs font-bold text-slate-600 uppercase py-3">ខែ</TableHead>
                <TableHead class="text-xs font-bold text-slate-600 uppercase py-3">ទឹកប្រាក់សរុប</TableHead>
                <TableHead class="text-xs font-bold text-slate-600 uppercase py-3">កាលបរិច្ឆេទទូទាត់</TableHead>
                <TableHead class="text-xs font-bold text-slate-600 uppercase py-3 pr-4 sm:pr-5 text-right">ស្ថានភាព
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow v-for="inv in invoices" :key="inv.id">
                <TableCell class="py-3 pl-4 sm:pl-5 text-xs font-bold text-slate-900">{{ inv.id }}</TableCell>
                <TableCell class="py-3 text-xs text-slate-600">{{ inv.month }}</TableCell>
                <TableCell class="py-3 text-xs font-extrabold text-slate-900">${{ inv.amount.toFixed(2) }}</TableCell>
                <TableCell class="py-3 text-xs text-slate-600">{{ inv.paidDate }}</TableCell>
                <TableCell class="py-3 pr-4 sm:pr-5 text-right">
                  <Badge variant="outlineSuccess">
                    <span>បានបង់រួច</span>
                  </Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
    </div>

    <!-- Edit Modal Dialog -->
    <TenantDialog v-model:open="isEditModalOpen" :tenant="{
      id: tenant.id,
      name: tenant.name,
      phone: tenant.phone,
      email: tenant.email,
      gender: 'Male',
      address: tenant.address,
      propertyName: tenant.propertyName,
      roomNumber: tenant.roomNumber,
      rentPrice: tenant.rentPrice,
      depositAmount: tenant.depositAmount,
      startDate: tenant.startDate,
      endDate: tenant.endDate,
      emergencyName: tenant.emergencyName,
      emergencyPhone: tenant.emergencyPhone,
      emergencyRelation: tenant.emergencyRelation,
      status: tenant.status
    }" @save="handleSaveTenant" />
  </div>
</template>
