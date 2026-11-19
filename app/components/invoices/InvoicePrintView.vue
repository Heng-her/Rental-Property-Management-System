<script setup lang="ts">
import { computed } from 'vue'
import type { Invoice } from '~/types/invoice'
import Badge from '~/components/ui/badge/Badge.vue'
import AppLogo from '~/components/ui/AppLogo.vue'
import {
  type InvoiceThemeId,
  type InvoiceTheme,
  getInvoiceTheme
} from './invoiceThemes'

const props = withDefaults(
  defineProps<{
    invoice: Invoice
    theme?: InvoiceThemeId | InvoiceTheme
  }>(),
  {
    theme: 'indigo'
  }
)

const currentTheme = computed<InvoiceTheme>(() => {
  if (typeof props.theme === 'object' && props.theme !== null) {
    return props.theme
  }
  return getInvoiceTheme(props.theme)
})

const isPaid = computed(() => {
  return props.invoice.status === 'Paid' || (props.invoice.paidAmount > 0 && props.invoice.outstandingAmount <= 0)
})

const isVoid = computed(() => {
  return props.invoice.status === 'Void'
})

const paidDate = computed(() => {
  if (props.invoice.payments && props.invoice.payments.length > 0) {
    const lastPayment = props.invoice.payments[props.invoice.payments.length - 1]
    if (lastPayment && lastPayment.paymentDate) return lastPayment.paymentDate
  }
  return props.invoice.updatedAt || props.invoice.issueDate
})

const statusVariant = computed(() => {
  switch (props.invoice.status) {
    case 'Paid':
      return 'success'
    case 'Partially Paid':
      return 'warning'
    case 'Overdue':
      return 'destructive'
    case 'Void':
      return 'destructive'
    default:
      return 'outline'
  }
})

const statusLabelKh = computed(() => {
  switch (props.invoice.status) {
    case 'Paid':
      return 'បានទូទាត់រួចរាល់ (Paid)'
    case 'Partially Paid':
      return 'បានបង់មួយចំនួន (Partially Paid)'
    case 'Overdue':
      return 'ហួសកាលកំណត់ (Overdue)'
    case 'Void':
      return 'ទុកជាមោឃៈ (Void)'
    case 'Issued':
      return 'បានចេញវិក្កយបត្រ (Issued)'
    default:
      return 'ព្រាង (Draft)'
  }
})

function formatCurrency(val?: number): string {
  if (val === undefined || isNaN(val)) return '$0.00'
  return `$${val.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
</script>

<template>
  <div
    class="printable-invoice relative overflow-hidden bg-white text-slate-800 rounded-2xl border border-slate-200/80 shadow-sm p-4 sm:p-8 md:p-10 max-w-4xl mx-auto print:border-none print:shadow-none print:p-0 print:max-w-none print:rounded-none">
    
    <!-- Top Decorative Gradient Accent Bar (Color matches selected theme) -->
    <div
      :class="[
        'h-2 sm:h-2.5 w-full -mt-4 sm:-mt-8 md:-mt-10 -mx-4 sm:-mx-8 md:-mx-10 mb-4 sm:mb-6 transition-colors print:h-1.5 print:mt-0 print:mx-0 print:mb-4',
        currentTheme.topBarGradient
      ]"
    />

    <!-- Watermark Stamp for Rejected / Void Invoice (អក្សរធំ, ពណ៌ក្រហម, គ្មាន BG) -->
    <div
      v-if="isVoid"
      class="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden z-10 opacity-15 select-none print:opacity-20"
    >
      <span
        class="text-6xl sm:text-8xl md:text-9xl font-black text-red-600 -rotate-12 border-8 border-red-600 p-4 sm:p-8 rounded-3xl tracking-widest uppercase"
      >
        REJECTED
      </span>
    </div>

    <!-- Top Header: Brand & Invoice Meta -->
    <div
      class="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-slate-200/80 print:pb-4">
      <!-- Business Info -->
      <div class="space-y-1.5 sm:space-y-2">
        <div class="flex items-center gap-2.5">
          <AppLogo size="md" :to="'#'" class="pointer-events-none" />
        </div>
        <div class="text-xs text-slate-500 space-y-0.5 pt-1">
          <p class="font-bold text-slate-800 text-sm">{{ invoice.propertyName }}</p>
          <p>{{ invoice.propertyAddress || 'រាជធានីភ្នំពេញ ព្រះរាជាណាចក្រកម្ពុជា' }}</p>
          <p>ទូរស័ព្ទ៖ <span class="font-mono font-medium">{{ invoice.propertyPhone || '+855 12 345 678' }}</span></p>
          <p v-if="invoice.propertyEmail">អ៊ីមែល៖ {{ invoice.propertyEmail }}</p>
        </div>
      </div>

      <!-- Invoice Title & Details -->
      <div class="sm:text-right space-y-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
        <div class="inline-flex items-center gap-2">
          <h1 class="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 uppercase">
            វិក្កយបត្រ / INVOICE
          </h1>
        </div>
        <div class="space-y-1 text-xs">
          <p :class="['font-mono font-bold text-sm sm:text-base tracking-wide', currentTheme.accentText]">
            #{{ invoice.invoiceNumber }}
          </p>
          <p class="text-slate-500">
            កាលបរិច្ឆេទចេញ៖ <span class="font-mono font-medium text-slate-700">{{ invoice.issueDate }}</span>
          </p>
          <p class="text-slate-500">
            ថ្ងៃឱសានវាទបង់ប្រាក់៖ <span class="font-mono font-semibold text-rose-600">{{ invoice.dueDate }}</span>
          </p>
          <div class="pt-1 flex sm:justify-end">
            <Badge :variant="statusVariant" class="px-2.5 py-0.5 text-xs font-semibold">
              {{ statusLabelKh }}
            </Badge>
          </div>
        </div>
      </div>
    </div>

    <!-- Client / Tenant & Room Information (Light Card with Opacity 50% => 60%) -->
    <div
      :class="[
        'grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-5 my-4 sm:my-5 rounded-xl border transition-colors print:py-3 print:px-4',
        currentTheme.infoCardBg,
        currentTheme.infoCardBorder
      ]"
    >
      <div>
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          ចេញជូនអតិថិជន (Billed To):
        </span>
        <h3 class="text-base font-bold text-slate-900 mt-1">
          {{ invoice.tenantName }}
        </h3>
        <div class="text-xs text-slate-600 mt-1 space-y-0.5">
          <p>ទូរស័ព្ទ៖ <span class="font-mono font-medium">{{ invoice.tenantPhone }}</span></p>
          <p v-if="invoice.tenantEmail">អ៊ីមែល៖ {{ invoice.tenantEmail }}</p>
        </div>
      </div>

      <div class="sm:text-right pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-200/50">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          ព័ត៌មានបន្ទប់ និងការជួល (Rental Unit):
        </span>
        <h4 :class="['text-base font-bold mt-1', currentTheme.accentText]">
          បន្ទប់ {{ invoice.roomNumber }}
          <span v-if="invoice.floorNumber" class="text-xs text-slate-500 font-normal">
            (ជាន់ទី {{ invoice.floorNumber }})
          </span>
        </h4>
        <div class="text-xs text-slate-600 mt-1 space-y-0.5">
          <p>អចលនទ្រព្យ៖ <span class="font-semibold text-slate-800">{{ invoice.propertyName }}</span></p>
          <p>
            វដ្តវិក្កយបត្រ៖
            <span
              :class="[
                'font-mono font-bold px-2 py-0.5 rounded border border-slate-200/60 print:border-none',
                currentTheme.billingPeriodBg
              ]"
            >
              {{ invoice.billingPeriod }}
            </span>
          </p>
        </div>
      </div>
    </div>

    <!-- Line Items Table (with Horizontal scroll protection on mobile) -->
    <div class="py-2 sm:py-4 print:py-2">
      <div class="overflow-x-auto -mx-4 sm:mx-0 px-4 sm:px-0">
        <table
          :class="[
            'w-full text-left border-collapse text-xs sm:text-sm min-w-[480px]',
            currentTheme.tableBorderGrid ? 'border border-slate-200/90 rounded-lg overflow-hidden' : ''
          ]"
        >
          <thead>
            <tr
              :class="[
                'border-b-2 text-[11px] font-bold uppercase tracking-wider transition-colors',
                currentTheme.tableHeaderBg,
                currentTheme.tableHeaderBorder,
                currentTheme.tableHeaderText
              ]"
            >
              <th
                :class="[
                  'py-2.5 sm:py-3 px-3 text-center w-10 sm:w-12',
                  currentTheme.tableBorderGrid ? 'border-r border-slate-200/90' : ''
                ]"
              >
                ល.រ
              </th>
              <th
                :class="[
                  'py-2.5 sm:py-3 px-3',
                  currentTheme.tableBorderGrid ? 'border-r border-slate-200/90' : ''
                ]"
              >
                បរិយាយ (Description)
              </th>
              <th
                :class="[
                  'py-2.5 sm:py-3 px-3 text-center',
                  currentTheme.tableBorderGrid ? 'border-r border-slate-200/90' : ''
                ]"
              >
                បរិមាណ (Qty)
              </th>
              <th
                :class="[
                  'py-2.5 sm:py-3 px-3 text-right',
                  currentTheme.tableBorderGrid ? 'border-r border-slate-200/90' : ''
                ]"
              >
                តម្លៃឯកតា (Rate)
              </th>
              <th class="py-2.5 sm:py-3 px-3 text-right">
                ទឹកប្រាក់ (Amount)
              </th>
            </tr>
          </thead>
          <tbody
            :class="[
              currentTheme.tableBorderGrid ? 'divide-y divide-slate-200/80' : 'divide-y divide-slate-100'
            ]"
          >
            <tr
              v-for="(item, idx) in invoice.items"
              :key="item.id"
              :class="[
                'transition-colors print:hover:bg-transparent',
                currentTheme.tableRowHover
              ]"
            >
              <td
                :class="[
                  'py-3 px-3 text-center text-slate-400 font-mono',
                  currentTheme.tableBorderGrid ? 'border-r border-slate-200/80' : ''
                ]"
              >
                {{ idx + 1 }}
              </td>
              <td
                :class="[
                  'py-3 px-3',
                  currentTheme.tableBorderGrid ? 'border-r border-slate-200/80' : ''
                ]"
              >
                <div class="font-semibold text-slate-800">{{ item.description }}</div>
                <div
                  v-if="item.prevReading !== undefined && item.currentReading !== undefined"
                  class="text-[11px] text-slate-500 font-mono mt-0.5"
                >
                  លេខកុងទ័រ៖ {{ item.prevReading }} ➔ {{ item.currentReading }} (ប្រើប្រាស់៖ {{ (item.currentReading - item.prevReading).toFixed(1) }} {{ item.unitName }})
                </div>
              </td>
              <td
                :class="[
                  'py-3 px-3 text-center font-mono font-medium text-slate-700 whitespace-nowrap',
                  currentTheme.tableBorderGrid ? 'border-r border-slate-200/80' : ''
                ]"
              >
                {{ item.quantity }} {{ item.unitName || '' }}
              </td>
              <td
                :class="[
                  'py-3 px-3 text-right font-mono text-slate-600 whitespace-nowrap',
                  currentTheme.tableBorderGrid ? 'border-r border-slate-200/80' : ''
                ]"
              >
                {{ formatCurrency(item.unitPrice) }}
              </td>
              <td class="py-3 px-3 text-right font-mono font-bold text-slate-900 whitespace-nowrap">
                {{ formatCurrency(item.amount) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Financial Calculation Summary (Totals first on mobile, Bank info below) -->
      <div class="flex flex-col sm:flex-row justify-between items-start gap-6 pt-6 border-t border-slate-200/80 mt-2">
        <!-- Totals breakdown (order-1 on mobile, order-2 on desktop) -->
        <div class="w-full sm:w-5/12 order-1 sm:order-2 space-y-2.5 text-xs sm:text-sm">
          <div class="flex justify-between py-1 text-slate-600">
            <span>ទឹកប្រាក់សរុប (Subtotal):</span>
            <span class="font-mono font-semibold text-slate-900">{{ formatCurrency(invoice.subtotal) }}</span>
          </div>

          <div v-if="invoice.discountAmount" class="flex justify-between py-1 text-emerald-600">
            <span>បញ្ចុះតម្លៃ (Discount):</span>
            <span class="font-mono font-semibold">-{{ formatCurrency(invoice.discountAmount) }}</span>
          </div>

          <div v-if="invoice.taxAmount" class="flex justify-between py-1 text-slate-600">
            <span>ពន្ធ (VAT):</span>
            <span class="font-mono font-semibold">{{ formatCurrency(invoice.taxAmount) }}</span>
          </div>

          <!-- Total Due Highlight Box (Light Opacity 50% => 60%) -->
          <div
            :class="[
              'flex justify-between items-center py-2.5 sm:py-3 px-3.5 rounded-xl border text-sm sm:text-base font-bold transition-colors print:bg-slate-100 print:border-slate-300',
              currentTheme.totalBoxBg,
              currentTheme.totalBoxBorder,
              currentTheme.totalBoxText
            ]"
          >
            <span>សរុបត្រូវបង់ (Total Due):</span>
            <span
              :class="[
                'text-base sm:text-lg font-mono font-extrabold print:text-slate-900',
                currentTheme.totalBoxAmount
              ]"
            >
              {{ formatCurrency(invoice.totalAmount) }}
            </span>
          </div>

          <!-- Paid & Outstanding -->
          <div class="pt-1 space-y-1 text-xs">
            <div class="flex justify-between text-slate-500">
              <span>ប្រាក់បានបង់ (Paid Amount):</span>
              <span class="font-mono font-semibold text-emerald-600">{{ formatCurrency(invoice.paidAmount) }}</span>
            </div>
            <div class="flex justify-between text-slate-700 font-semibold">
              <span>ប្រាក់នៅខ្វះ (Balance Due):</span>
              <span class="font-mono font-bold text-rose-600">{{ formatCurrency(invoice.outstandingAmount) }}</span>
            </div>
          </div>
        </div>

        <!-- Payment & Bank Info (order-2 on mobile, order-1 on desktop) - Light Opacity 50% => 60% -->
        <div class="w-full sm:w-1/2 order-2 sm:order-1 space-y-3">
          <div
            :class="[
              'p-3.5 sm:p-4 rounded-xl border text-xs space-y-2 transition-colors print:border-slate-300',
              currentTheme.bankCardBg,
              currentTheme.bankCardBorder
            ]"
          >
            <div class="flex items-center justify-between">
              <span class="font-bold text-slate-800 uppercase tracking-wide text-[11px]">
                ព័ត៌មានគណនីទូទាត់ (Payment Information)
              </span>
              <span
                :class="[
                  'text-[10px] font-bold px-2 py-0.5 rounded',
                  currentTheme.bankBadgeBg,
                  currentTheme.bankBadgeText
                ]"
              >
                KHQR Supported
              </span>
            </div>
            <div class="space-y-1 font-mono text-slate-700">
              <p><span class="text-slate-500">ធនាគារ (Bank):</span> <strong class="text-slate-900">{{
                invoice.bankInfo?.bankName || 'ABA Bank' }}</strong></p>
              <p><span class="text-slate-500">ឈ្មោះគណនី (Name):</span> <strong class="text-slate-900">{{
                invoice.bankInfo?.accountName || 'SMARTRENT CO., LTD' }}</strong></p>
              <p><span class="text-slate-500">លេខគណនី (A/C No):</span> <strong :class="['text-sm font-bold', currentTheme.accentText]">{{
                invoice.bankInfo?.accountNumber || '001 888 999 (USD)' }}</strong></p>
            </div>
            <p class="text-[11px] text-slate-500 italic pt-1">
              * សូមបញ្ជាក់លេខវិក្កយបត្រ <strong>#{{ invoice.invoiceNumber }}</strong> ក្នុងចំណាំផ្ទេរប្រាក់ (Remarks)។
            </p>
          </div>

          <div
            v-if="invoice.note"
            class="text-xs text-slate-600 p-3 bg-amber-50/60 rounded-xl border border-amber-200/60"
          >
            <span class="font-bold text-amber-800">កំណត់ចំណាំ៖</span> {{ invoice.note }}
          </div>
        </div>
      </div>
    </div>

    <!-- Signatures and Payment Confirmation Section -->
    <div
      class="pt-6 sm:pt-8 pb-3 border-t border-slate-200 text-xs text-center print:pt-5 print:pb-2">
      <!-- 1. When Paid: Classic Red Stamp (អក្សរធំ, ពណ៌ក្រហម, គ្មាន BG / No Background Color) -->
      <div v-if="isPaid" class="space-y-4">
        <div class="grid grid-cols-2 gap-4 sm:gap-8">
          <!-- Received By Column (អ្នកទទួលប្រាក់) -->
          <div class="flex flex-col items-center">
            <p class="font-semibold text-slate-700 text-[11px] sm:text-xs">អ្នកទទួលប្រាក់ (Received By)</p>
            <div
              class="mt-3 sm:mt-4 py-2 px-3 sm:px-4 rounded-xl border-2 border-dashed border-red-600 bg-transparent text-red-600 w-4/5 sm:w-3/4 flex flex-col items-center justify-center">
              <span class="font-black text-sm sm:text-base tracking-widest uppercase text-red-600">
                បានទទួលប្រាក់ (RECEIVED)
              </span>
              <span class="text-[11px] font-mono font-bold text-red-600 mt-0.5">
                {{ paidDate }}
              </span>
            </div>
            <p class="text-[10px] sm:text-[11px] text-slate-400 mt-1.5">កាលបរិច្ឆេទ / Date</p>
          </div>

          <!-- Customer Signature Column -->
          <div class="flex flex-col items-center">
            <p class="font-semibold text-slate-700 text-[11px] sm:text-xs">អតិថិជន (Customer)</p>
            <div
              class="mt-3 sm:mt-4 py-2 px-3 sm:px-4 rounded-xl border-2 border-dashed border-red-600 bg-transparent text-red-600 w-4/5 sm:w-3/4 flex flex-col items-center justify-center">
              <span class="font-black text-sm sm:text-base tracking-widest uppercase text-red-600">
                បានបង់រួច (PAID)
              </span>
              <span class="text-[11px] font-mono font-bold text-red-600 mt-0.5">
                {{ paidDate }}
              </span>
            </div>
            <p class="text-[10px] sm:text-[11px] text-slate-400 mt-1.5">កាលបរិច្ឆេទ / Date</p>
          </div>
        </div>

        <!-- Paid Note -->
        <div class="text-center pt-1 text-slate-500">
          <p class="text-[10px] sm:text-[11px] text-slate-600 italic">
            * កំណត់ចំណាំ (Note)៖ វិក្កយបត្រនេះបានទូទាត់រួចរាល់តាមរយៈប្រព័ន្ធកុំព្យូទ័រ/ធនាគារ មិនតម្រូវឱ្យមានហត្ថលេខា ឬត្រាឡើយ។
          </p>
          <p class="text-[9px] sm:text-[10px] text-slate-400 italic mt-0.5">
            (This invoice has been settled via electronic transaction. No physical signature or official stamp is required.)
          </p>
        </div>
      </div>

      <!-- 2. When Void / Rejected: Red Stamp (អក្សរធំ, ពណ៌ក្រហម, គ្មាន BG) -->
      <div v-else-if="isVoid" class="space-y-4">
        <div class="grid grid-cols-2 gap-4 sm:gap-8">
          <!-- Prepared By Column -->
          <div class="flex flex-col items-center">
            <p class="font-semibold text-slate-700 text-[11px] sm:text-xs">អ្នករៀបចំ (Prepared By)</p>
            <div
              class="mt-3 sm:mt-4 py-2 px-3 sm:px-4 rounded-xl border-2 border-dashed border-red-600 bg-transparent text-red-600 w-4/5 sm:w-3/4 flex flex-col items-center justify-center">
              <span class="font-black text-sm sm:text-base tracking-widest uppercase text-red-600">
                បដិសេធ (REJECTED)
              </span>
              <span class="text-[11px] font-mono font-bold text-red-600 mt-0.5">
                {{ paidDate }}
              </span>
            </div>
            <p class="text-[10px] sm:text-[11px] text-slate-400 mt-1.5">កាលបរិច្ឆេទ / Date</p>
          </div>

          <!-- Customer Signature Column -->
          <div class="flex flex-col items-center">
            <p class="font-semibold text-slate-700 text-[11px] sm:text-xs">អតិថិជន (Customer)</p>
            <div
              class="mt-3 sm:mt-4 py-2 px-3 sm:px-4 rounded-xl border-2 border-dashed border-red-600 bg-transparent text-red-600 w-4/5 sm:w-3/4 flex flex-col items-center justify-center">
              <span class="font-black text-sm sm:text-base tracking-widest uppercase text-red-600">
                បដិសេធ (REJECTED)
              </span>
              <span class="text-[11px] font-mono font-bold text-red-600 mt-0.5">
                {{ paidDate }}
              </span>
            </div>
            <p class="text-[10px] sm:text-[11px] text-slate-400 mt-1.5">កាលបរិច្ឆេទ / Date</p>
          </div>
        </div>

        <!-- Void / Rejected Note -->
        <div class="text-center pt-1 text-slate-500">
          <p class="text-[10px] sm:text-[11px] text-red-600 font-semibold italic">
            * កំណត់ចំណាំ (Note)៖ វិក្កយបត្រនេះត្រូវបានបដិសេធ ឬទុកជាមោឃៈ (Void/Rejected) មិនមានសុពលភាពឡើយ។
          </p>
          <p class="text-[9px] sm:text-[10px] text-slate-400 italic mt-0.5">
            (This invoice is void and cancelled. Not valid for payment.)
          </p>
        </div>
      </div>

      <!-- 3. When Unpaid / Issued: Display Standard Lines + Payment Advice Note -->
      <div v-else class="space-y-4">
        <div class="grid grid-cols-2 gap-4 sm:gap-8">
          <div>
            <p class="font-semibold text-slate-700 text-[11px] sm:text-xs">ហត្ថលេខាអ្នករៀបចំ (Prepared By)</p>
            <div class="mt-12 sm:mt-16 border-b border-dashed border-slate-400 w-4/5 sm:w-3/4 mx-auto" />
            <p class="text-[10px] sm:text-[11px] text-slate-400 mt-1">កាលបរិច្ឆេទ / Date</p>
          </div>

          <div>
            <p class="font-semibold text-slate-700 text-[11px] sm:text-xs">ហត្ថលេខាអតិថិជន (Customer Signature)</p>
            <div class="mt-12 sm:mt-16 border-b border-dashed border-slate-400 w-4/5 sm:w-3/4 mx-auto" />
            <p class="text-[10px] sm:text-[11px] text-slate-400 mt-1">កាលបរិច្ឆេទ / Date</p>
          </div>
        </div>

        <!-- Unpaid Note -->
        <div class="text-center pt-1 text-slate-400">
          <p class="text-[10px] sm:text-[11px] text-slate-500 italic">
            * វិក្កយបត្រនេះត្រូវបានបង្កើតឡើងដោយប្រព័ន្ធកុំព្យូទ័រ មិនតម្រូវឱ្យមានហត្ថលេខាឡើយ (ករណីទូទាត់តាម KHQR/ធនាគារ បង្កាន់ដៃផ្ទេរប្រាក់មានសុពលភាពជាផ្លូវការ)។
          </p>
          <p class="text-[9px] sm:text-[10px] text-slate-400 italic mt-0.5">
            (This is a computer-generated invoice. For KHQR or bank transfers, the transaction slip serves as official proof.)
          </p>
        </div>
      </div>
    </div>

    <!-- Printable Footer Note -->
    <div class="text-center text-[10px] text-slate-400 pt-3 sm:pt-4 border-t border-slate-100 print:pt-2">
      អរគុណសម្រាប់ការស្នាក់នៅជាមួយយើងខ្ញុំ! SmartRent - ប្រព័ន្ធគ្រប់គ្រងអចលនទ្រព្យ និងបន្ទប់ជួល
    </div>
  </div>
</template>

<style scoped>
@media print {
  .printable-invoice {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
    box-shadow: none !important;
    border: none !important;
    border-radius: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
    max-width: 100% !important;
    width: 100% !important;
  }
}
</style>
