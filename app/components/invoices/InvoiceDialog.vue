<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '~/components/ui/dialog'
import Button from '~/components/ui/button/Button.vue'
import Input from '~/components/ui/input/Input.vue'
import AppSelect from '~/components/ui/AppSelect.vue'
import AppDatePicker from '~/components/ui/AppDatePicker.vue'
import type { Invoice, InvoiceItem } from '~/types/invoice'
import { Plus, Trash2, Receipt, Calendar, User, DollarSign } from '@lucide/vue'

const props = defineProps<{
  open: boolean
  invoice?: Invoice | null
}>()

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'save', invoice: Invoice): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const isEdit = computed(() => !!props.invoice)

// Mock Available Rooms with Active Contracts
const roomOptions = [
  {
    label: 'A-101 - សុខ ចាន់ដារ៉ា (Sunrise Luxury Apartment)',
    value: 'A-101',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    propertyAddress: 'ផ្លូវ ២៧១ សង្កាត់បឹងទំពុន ខណ្ឌមានជ័យ រាជធានីភ្នំពេញ',
    propertyPhone: '012 889 977',
    tenantId: 'TNT-001',
    tenantName: 'សុខ ចាន់ដារ៉ា',
    tenantPhone: '012 889 977',
    rentPrice: 280,
    floorNumber: 1
  },
  {
    label: 'A-102 - លី ម៉េងហុង (Sunrise Luxury Apartment)',
    value: 'A-102',
    propertyId: 'prop-01',
    propertyName: 'Sunrise Luxury Apartment',
    propertyAddress: 'ផ្លូវ ២៧១ សង្កាត់បឹងទំពុន ខណ្ឌមានជ័យ រាជធានីភ្នំពេញ',
    propertyPhone: '012 889 977',
    tenantId: 'TNT-002',
    tenantName: 'លី ម៉េងហុង',
    tenantPhone: '098 765 432',
    rentPrice: 320,
    floorNumber: 1
  },
  {
    label: 'B-201 - ជា សុវណ្ណារ៉ា (BKK1 Modern Studio)',
    value: 'B-201',
    propertyId: 'prop-02',
    propertyName: 'BKK1 Modern Studio',
    propertyAddress: 'ផ្លូវ ៥៧ សង្កាត់បឹងកេងកង ១ ខណ្ឌបឹងកេងកង រាជធានីភ្នំពេញ',
    propertyPhone: '010 334 556',
    tenantId: 'TNT-003',
    tenantName: 'ជា សុវណ្ណារ៉ា',
    tenantPhone: '010 334 556',
    rentPrice: 450,
    floorNumber: 2
  },
  {
    label: 'V-01 - ហេង វិសាល (Sensok Green Villa)',
    value: 'V-01',
    propertyId: 'prop-03',
    propertyName: 'Sensok Green Villa',
    propertyAddress: 'ផ្លូវ ឧកញ៉ាទ្រីហេង សង្កាត់ភ្នំពេញថ្មី ខណ្ឌសែនសុខ',
    propertyPhone: '077 112 233',
    tenantId: 'TNT-004',
    tenantName: 'ហេង វិសាល',
    tenantPhone: '077 112 233',
    rentPrice: 650,
    floorNumber: 1
  }
]

const monthOptions = [
  { label: 'ខែ វិច្ឆិកា 2026 (2026-11)', value: '2026-11' },
  { label: 'ខែ តុលា 2026 (2026-10)', value: '2026-10' },
  { label: 'ខែ កញ្ញា 2026 (2026-09)', value: '2026-09' },
  { label: 'ខែ សីហា 2026 (2026-08)', value: '2026-08' },
  { label: 'ខែ កក្កដា 2026 (2026-07)', value: '2026-07' }
]

const selectedRoom = ref<string>('A-101')
const billingPeriod = ref<string>('2026-11')
const issueDate = ref<string>(new Date().toISOString().split('T')[0] ?? '')
const dueDate = ref<string>('2026-11-05')
const discountAmount = ref<number>(0)
const note = ref<string>('សូមទូទាត់ត្រឹមថ្ងៃកំណត់។ អរគុណ!')
const status = ref<'Draft' | 'Issued'>('Issued')

const items = ref<InvoiceItem[]>([
  {
    id: 'item-1',
    description: 'ថ្លៃជួលបន្ទប់ប្រចាំខែ (Monthly Rent)',
    type: 'rent',
    quantity: 1,
    unitPrice: 280,
    amount: 280
  },
  {
    id: 'item-2',
    description: 'ថ្លៃភ្លើង (Electricity - 120 kWh @ $0.25)',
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
    description: 'ថ្លៃទឹក (Water - 8 m³ @ $0.60)',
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
    description: 'ថ្លៃសេវាសំរាម និងអនាម័យ (Trash & Cleaning)',
    type: 'trash',
    quantity: 1,
    unitPrice: 3,
    amount: 3
  }
])

// Auto update line items when room changes in create mode
watch(selectedRoom, (roomCode) => {
  if (isEdit.value) return
  const matched = roomOptions.find((r) => r.value === roomCode)
  if (matched) {
    items.value[0] = {
      id: 'item-1',
      description: `ថ្លៃជួលបន្ទប់ ${matched.value} ប្រចាំខែ (Monthly Rent)`,
      type: 'rent',
      quantity: 1,
      unitPrice: matched.rentPrice,
      amount: matched.rentPrice
    }
  }
})

// Populate edit mode
watch(
  () => props.invoice,
  (inv) => {
    if (inv) {
      selectedRoom.value = inv.roomNumber
      billingPeriod.value = inv.billingPeriod
      issueDate.value = inv.issueDate
      dueDate.value = inv.dueDate
      discountAmount.value = inv.discountAmount || 0
      note.value = inv.note || ''
      status.value = inv.status === 'Draft' ? 'Draft' : 'Issued'
      items.value = JSON.parse(JSON.stringify(inv.items))
    }
  },
  { immediate: true }
)

function addItem() {
  items.value.push({
    id: `item-${Date.now()}`,
    description: '',
    type: 'other',
    quantity: 1,
    unitPrice: 0,
    amount: 0
  })
}

function removeItem(idx: number) {
  if (items.value.length <= 1) return
  items.value.splice(idx, 1)
}

function updateItemAmount(item: InvoiceItem) {
  item.amount = Number((item.quantity * item.unitPrice).toFixed(2))
}

const subtotal = computed(() => {
  return items.value.reduce((sum: number, item: InvoiceItem) => sum + (Number(item.amount) || 0), 0)
})

const totalAmount = computed(() => {
  return Math.max(0, subtotal.value - (Number(discountAmount.value) || 0))
})

function handleSubmit() {
  const roomData = roomOptions.find((r) => r.value === selectedRoom.value) ?? roomOptions[0]!
  const newInvoice: Invoice = {
    id: props.invoice?.id || `inv-${Date.now()}`,
    invoiceNumber: props.invoice?.invoiceNumber || `INV-${billingPeriod.value.replace('-', '')}-${String(Math.floor(Math.random() * 900) + 100)}`,
    propertyId: roomData.propertyId,
    propertyName: roomData.propertyName,
    propertyAddress: roomData.propertyAddress,
    propertyPhone: roomData.propertyPhone,
    roomId: `room-${selectedRoom.value}`,
    roomNumber: selectedRoom.value,
    floorNumber: roomData.floorNumber,
    tenantId: roomData.tenantId,
    tenantName: roomData.tenantName,
    tenantPhone: roomData.tenantPhone,
    billingPeriod: billingPeriod.value,
    issueDate: issueDate.value,
    dueDate: dueDate.value,
    items: items.value,
    subtotal: subtotal.value,
    discountAmount: Number(discountAmount.value) || 0,
    totalAmount: totalAmount.value,
    paidAmount: props.invoice?.paidAmount || 0,
    outstandingAmount: totalAmount.value - (props.invoice?.paidAmount || 0),
    status: status.value,
    note: note.value,
    bankInfo: {
      bankName: 'ABA Bank',
      accountName: 'SMARTRENT CO., LTD',
      accountNumber: '001 888 999 (USD)'
    },
    createdAt: props.invoice?.createdAt || new Date().toISOString()
  }

  emit('save', newInvoice)
  isOpen.value = false
}
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl p-6 border border-slate-200 bg-white shadow-xl gap-0">
      <DialogHeader class="pb-3 border-b border-slate-100 text-left">
        <div class="flex items-center gap-2">
          <div class="p-2 rounded-xl bg-indigo-50 text-indigo-600">
            <Receipt class="h-5 w-5" />
          </div>
          <div>
            <DialogTitle class="text-base font-bold text-slate-900">
              {{ isEdit ? 'កែសម្រួលវិក្កយបត្រ (Edit Invoice)' : 'បង្កើតវិក្កយបត្រថ្មី (Create Invoice)' }}
            </DialogTitle>
            <DialogDescription class="text-xs text-slate-500">
              បំពេញព័ត៌មានបន្ទប់ ថ្លៃជួល និងថ្លៃទឹកភ្លើងសម្រាប់ចេញវិក្កយបត្រ
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>

      <form class="space-y-4 pt-4" @submit.prevent="handleSubmit">
        <!-- Room & Tenant Selection -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div class="space-y-1 sm:col-span-2">
            <label class="text-xs font-semibold text-slate-700">
              ជ្រើសរើសបន្ទប់ / អ្នកជួល <span class="text-rose-500">*</span>
            </label>
            <AppSelect
              v-model="selectedRoom"
              :options="roomOptions"
              placeholder="ជ្រើសរើសបន្ទប់..."
              :disabled="isEdit"
            />
          </div>

          <div class="space-y-1">
            <label class="text-xs font-semibold text-slate-700">
              វដ្តវិក្កយបត្រ (Billing Month) <span class="text-rose-500">*</span>
            </label>
            <AppSelect
              v-model="billingPeriod"
              :options="monthOptions"
              placeholder="ជ្រើសរើសវដ្តខែ..."
            />
          </div>

          <div class="space-y-1">
            <label class="text-xs font-semibold text-slate-700">
              ថ្ងៃឱសានវាទបង់ប្រាក់ (Due Date) <span class="text-rose-500">*</span>
            </label>
            <AppDatePicker
              v-model="dueDate"
              placeholder="ជ្រើសរើសថ្ងៃឱសានវាទ"
              class="h-10 text-xs"
            />
          </div>
        </div>

        <!-- Line Items Section -->
        <div class="pt-2">
          <div class="flex items-center justify-between pb-2 border-b border-slate-100">
            <h4 class="text-xs font-bold text-slate-800 uppercase tracking-wide">
              មុខទំនិញ / សេវាកម្ម (Line Items)
            </h4>
            <Button
              variant="outline"
              size="xs"
              type="button"
              class="h-7 text-xs rounded-lg"
              @click="addItem"
            >
              <Plus class="h-3.5 w-3.5 mr-1 text-indigo-600" />
              បន្ថែមជួរ (Add Item)
            </Button>
          </div>

          <div class="space-y-2.5 mt-2.5">
            <div
              v-for="(item, idx) in items"
              :key="item.id"
              class="p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
            >
              <!-- Description -->
              <div class="w-full sm:flex-1">
                <Input
                  v-model="item.description"
                  type="text"
                  placeholder="បរិយាយមុខទំនិញ..."
                  class="h-8 text-xs bg-white text-slate-900"
                  required
                />
              </div>

              <!-- Quantity, Price, Amount & Action Row (responsive flex on mobile) -->
              <div class="flex items-center justify-between sm:justify-end gap-1.5 sm:gap-2 w-full sm:w-auto shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-slate-200/50">
                <!-- Quantity -->
                <div class="w-16 sm:w-20">
                  <Input
                    v-model.number="item.quantity"
                    type="number"
                    step="any"
                    placeholder="ចំនួន"
                    class="h-8 text-xs bg-white text-center font-mono text-slate-900"
                    required
                    @input="updateItemAmount(item)"
                  />
                </div>

                <span class="text-slate-400 text-xs sm:hidden">&times;</span>

                <!-- Unit Price -->
                <div class="w-20 sm:w-24">
                  <Input
                    v-model.number="item.unitPrice"
                    type="number"
                    step="any"
                    placeholder="តម្លៃ"
                    class="h-8 text-xs bg-white text-right font-mono text-slate-900"
                    required
                    @input="updateItemAmount(item)"
                  />
                </div>

                <!-- Amount Preview -->
                <div class="w-16 sm:w-20 text-right font-mono font-bold text-slate-800 text-xs px-1">
                  ${{ item.amount.toFixed(2) }}
                </div>

                <!-- Delete button -->
                <Button
                  variant="ghost"
                  size="icon-xs"
                  type="button"
                  class="text-rose-500 hover:text-rose-700 hover:bg-rose-50 shrink-0"
                  :disabled="items.length <= 1"
                  @click="removeItem(idx)"
                >
                  <Trash2 class="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <!-- Summary Totals -->
        <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200/90 space-y-2 text-xs">
          <div class="flex justify-between text-slate-600">
            <span>ទឹកប្រាក់សរុប (Subtotal):</span>
            <span class="font-mono font-bold text-slate-900">${{ subtotal.toFixed(2) }}</span>
          </div>

          <div class="flex justify-between items-center text-slate-600">
            <span>បញ្ចុះតម្លៃ ($):</span>
            <div class="w-28">
              <Input
                v-model.number="discountAmount"
                type="number"
                step="any"
                min="0"
                placeholder="0.00"
                class="h-7 text-xs bg-white text-right font-mono text-emerald-700"
              />
            </div>
          </div>

          <div class="flex justify-between items-center pt-2 border-t border-slate-200 text-sm font-bold text-indigo-950">
            <span>សរុបត្រូវបង់ (Total Due):</span>
            <span class="font-mono text-base text-indigo-700 font-extrabold">${{ totalAmount.toFixed(2) }}</span>
          </div>
        </div>

        <!-- Note -->
        <div class="space-y-1">
          <label class="text-xs font-semibold text-slate-700">កំណត់ចំណាំ (Note / Terms)</label>
          <Input
            v-model="note"
            type="text"
            placeholder="កំណត់ចំណាំលើវិក្កយបត្រ..."
            class="h-9 text-xs text-slate-900"
          />
        </div>

        <DialogFooter class="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
          <Button
            variant="outline"
            size="md"
            type="button"
            class="rounded-xl"
            @click="isOpen = false"
          >
            បោះបង់
          </Button>
          <Button
            variant="primary"
            size="md"
            type="submit"
            class="rounded-xl"
          >
            <Receipt class="h-4 w-4 mr-1.5" />
            {{ isEdit ? 'រក្សាទុកការកែប្រែ' : 'ចេញវិក្កយបត្រ' }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
