<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import {
  ArrowLeft,
  Printer,
  CreditCard,
  Edit,
  Share2,
  Ban,
  CheckCircle2,
  Calendar,
  DollarSign
} from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import TelegramButton from '~/components/ui/TelegramButton.vue'
import InvoicePrintView from '~/components/invoices/InvoicePrintView.vue'
import InvoiceThemeSelector from '~/components/invoices/InvoiceThemeSelector.vue'
import InvoicePaymentDialog from '~/components/invoices/InvoicePaymentDialog.vue'
import InvoiceDialog from '~/components/invoices/InvoiceDialog.vue'
import type { Invoice, InvoicePaymentRecord } from '~/types/invoice'
import type { InvoiceThemeId } from '~/components/invoices/invoiceThemes'

definePageMeta({
  layout: 'admin'
})

const route = useRoute()
const invoiceId = computed(() => String(route.params.id || 'INV-202611-001'))

useHead({
  title: `វិក្កយបត្រ #${invoiceId.value} - SmartRent`
})

// Dialog States
const isPaymentDialogOpen = ref(false)
const isEditDialogOpen = ref(false)
const toastMessage = ref<string | null>(null)

// Invoice Theme State (defaults to 'indigo', loads from / syncs with localStorage)
const selectedThemeId = ref<InvoiceThemeId>('indigo')

onMounted(() => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const saved = localStorage.getItem('smartrent_invoice_theme') as InvoiceThemeId
    if (saved && ['indigo', 'amber', 'corporate', 'emerald', 'rose', 'slate'].includes(saved)) {
      selectedThemeId.value = saved
    }
  }
})

watch(selectedThemeId, (newVal) => {
  if (typeof window !== 'undefined' && window.localStorage) {
    localStorage.setItem('smartrent_invoice_theme', newVal)
  }
})

function showToast(msg: string) {
  toastMessage.value = msg
  setTimeout(() => {
    toastMessage.value = null
  }, 3500)
}

// Sample Invoices Database (Mock state for prototype)
const invoice = ref<Invoice>({
  id: invoiceId.value,
  invoiceNumber: invoiceId.value.startsWith('INV-') ? invoiceId.value : `INV-202611-001`,
  propertyId: 'prop-01',
  propertyName: 'Sunrise Luxury Apartment',
  propertyAddress: 'ផ្លូវ ២៧១ សង្កាត់បឹងទំពុន ខណ្ឌមានជ័យ រាជធានីភ្នំពេញ',
  propertyPhone: '+855 12 889 977',
  propertyEmail: 'billing@sunriseluxury.com',
  roomId: 'room-101',
  roomNumber: 'A-101',
  floorNumber: 1,
  tenantId: 'TNT-001',
  tenantName: 'សុខ ចាន់ដារ៉ា (Sok Chandara)',
  tenantPhone: '012 889 977',
  tenantEmail: 'chandara.sok@gmail.com',
  billingPeriod: '2026-11',
  issueDate: '2026-11-01',
  dueDate: '2026-11-05',
  items: [
    {
      id: 'item-1',
      description: 'ថ្លៃជួលបន្ទប់ A-101 ប្រចាំខែវិច្ឆិកា ២០២៦ (Monthly Rent)',
      type: 'rent',
      quantity: 1,
      unitPrice: 280,
      amount: 280
    },
    {
      id: 'item-2',
      description: 'ថ្លៃប្រើប្រាស់អគ្គិសនី (Electricity)',
      type: 'electricity',
      quantity: 120,
      unitPrice: 0.25,
      unitName: 'kWh',
      prevReading: 1050,
      currentReading: 1170,
      amount: 30
    },
    {
      id: 'item-3',
      description: 'ថ្លៃប្រើប្រាស់ទឹកស្អាត (Clean Water Supply)',
      type: 'water',
      quantity: 8,
      unitPrice: 0.6,
      unitName: 'm³',
      prevReading: 142,
      currentReading: 150,
      amount: 4.8
    },
    {
      id: 'item-4',
      description: 'សេវាសំរាម និងអនាម័យរួម (Trash & Waste Disposal)',
      type: 'trash',
      quantity: 1,
      unitPrice: 3,
      amount: 3
    },
    {
      id: 'item-5',
      description: 'សេវាអ៊ីនធឺណិតល្បឿនលឿន (High-Speed Wi-Fi)',
      type: 'wifi',
      quantity: 1,
      unitPrice: 5,
      amount: 5
    }
  ],
  subtotal: 322.8,
  discountAmount: 0,
  taxAmount: 0,
  totalAmount: 322.8,
  paidAmount: 0,
  outstandingAmount: 322.8,
  status: 'Issued',
  note: 'សូមទូទាត់ត្រឹមថ្ងៃកំណត់ (ថ្ងៃទី ០៥ ខែវិច្ឆិកា)។ អរគុណសម្រាប់ការសហការ!',
  bankInfo: {
    bankName: 'ABA Bank',
    accountName: 'SMARTRENT CO., LTD',
    accountNumber: '001 888 999 (USD)'
  },
  createdAt: '2026-11-01T08:00:00Z'
})

// Trigger Print
function handlePrint() {
  window.print()
}

// Payment Recording
function handlePaymentSubmit(payment: Omit<InvoicePaymentRecord, 'id'>) {
  invoice.value.paidAmount += payment.amount
  invoice.value.outstandingAmount = Math.max(0, invoice.value.totalAmount - invoice.value.paidAmount)

  if (invoice.value.outstandingAmount <= 0) {
    invoice.value.status = 'Paid'
  } else {
    invoice.value.status = 'Partially Paid'
  }

  showToast(`បានកត់ត្រាការបង់ប្រាក់ចំនួន $${payment.amount.toFixed(2)} ដោយជោគជ័យ!`)
}

// Void Invoice
function handleVoid() {
  const ok = confirm(`តើលោកអ្នកពិតជាចង់ទុកវិក្កយបត្រ #${invoice.value.invoiceNumber} ជាមោឃៈ (Void) មែនទេ?`)
  if (!ok) return
  invoice.value.status = 'Void'
  showToast(`វិក្កយបត្រ #${invoice.value.invoiceNumber} ត្រូវបានទុកជាមោឃៈ (Void)`)
}

// Edit Save
function handleEditSave(updated: Invoice) {
  invoice.value = updated
  showToast('បានកែប្រែព័ត៌មានវិក្កយបត្រជោគជ័យ!')
}
</script>

<template>
  <div class="space-y-6">
    <!-- Toast Notification -->
    <div
      v-if="toastMessage"
      class="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl animate-in fade-in slide-in-from-bottom-2 print:hidden"
    >
      <CheckCircle2 class="h-4 w-4 text-emerald-400" />
      <span>{{ toastMessage }}</span>
    </div>

    <!-- Action Toolbar (Hidden during Print) -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
      <div class="flex items-start sm:items-center gap-2.5 sm:gap-3">
        <Button
          variant="outline"
          size="sm"
          class="rounded-xl shrink-0"
          @click="navigateTo('/invoices')"
        >
          <ArrowLeft class="h-4 w-4 mr-1 sm:mr-1.5" />
          <span class="hidden sm:inline">ត្រឡប់ទៅបញ្ជីវិក្កយបត្រ</span>
          <span class="sm:hidden">ត្រឡប់</span>
        </Button>
        <div>
          <h1 class="text-lg sm:text-2xl font-bold tracking-tight text-slate-900">
            វិក្កយបត្រ #{{ invoice.invoiceNumber }}
          </h1>
          <p class="text-[11px] sm:text-xs text-slate-500">
            សម្រាប់បន្ទប់ {{ invoice.roomNumber }} - {{ invoice.tenantName }}
          </p>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <!-- Telegram Share -->
        <TelegramButton
          :phone="invoice.tenantPhone"
          size="sm"
          label="ផ្ញើ Telegram"
        />

        <!-- Record Payment -->
        <Button
          v-if="invoice.status !== 'Paid' && invoice.status !== 'Void'"
          variant="primary"
          size="sm"
          class="rounded-xl shadow-xs"
          @click="isPaymentDialogOpen = true"
        >
          <CreditCard class="h-4 w-4 mr-1 sm:mr-1.5" />
          <span class="hidden sm:inline">កត់ត្រាការបង់ប្រាក់</span>
          <span class="sm:hidden">កត់ត្រាបង់</span>
        </Button>

        <!-- Edit (if not paid) -->
        <Button
          v-if="invoice.status !== 'Paid'"
          variant="outline"
          size="sm"
          class="rounded-xl"
          @click="isEditDialogOpen = true"
        >
          <Edit class="h-4 w-4 mr-1 sm:mr-1.5" />
          កែប្រែ
        </Button>

        <!-- Print Button -->
        <Button
          variant="secondary"
          size="sm"
          class="rounded-xl bg-slate-800 text-white hover:bg-slate-700"
          @click="handlePrint"
        >
          <Printer class="h-4 w-4 mr-1 sm:mr-1.5" />
          <span class="hidden sm:inline">បោះពុម្ព (Print / PDF)</span>
          <span class="sm:hidden">Print</span>
        </Button>

        <!-- Void -->
        <Button
          v-if="invoice.status !== 'Void' && invoice.status !== 'Paid'"
          variant="ghost"
          size="sm"
          class="text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-xl"
          @click="handleVoid"
        >
          <Ban class="h-4 w-4 mr-1" />
          មោឃៈ
        </Button>
      </div>
    </div>

    <!-- Invoice Theme & Color Selector (Hidden during Print) -->
    <InvoiceThemeSelector v-model="selectedThemeId" />

    <!-- Printable Invoice Document (Styled based on UI/invoice/ screenshots) -->
    <InvoicePrintView :invoice="invoice" :theme="selectedThemeId" />

    <!-- Payment Dialog -->
    <InvoicePaymentDialog
      v-model:open="isPaymentDialogOpen"
      :invoice="invoice"
      @submit="handlePaymentSubmit"
    />

    <!-- Edit Dialog -->
    <InvoiceDialog
      v-model:open="isEditDialogOpen"
      :invoice="invoice"
      @save="handleEditSave"
    />
  </div>
</template>

<style>
@media print {
  body {
    background-color: #ffffff !important;
  }
  aside,
  header,
  nav,
  .print\:hidden {
    display: none !important;
  }
}
</style>
