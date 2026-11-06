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
import {
  DollarSign,
  Building2,
  Calendar,
  ShieldAlert,
  CheckCircle2,
  Zap,
  Droplets
} from '@lucide/vue'

export interface UtilityRateItem {
  id?: string
  propertyId: string
  propertyName: string
  utilityType: 'electricity' | 'water' | 'garbage' | 'internet'
  billingMethod?: 'metered' | 'per_person' | 'fixed_room'
  ratePerUnit: number
  unitName: string
  currency: 'USD' | 'KHR'
  effectiveDate: string
  note?: string
}

const props = withDefaults(
  defineProps<{
    open: boolean
    rate?: UtilityRateItem | null
    loading?: boolean
  }>(),
  {
    open: false,
    rate: null,
    loading: false
  }
)

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
  (e: 'save', payload: UtilityRateItem): void
}>()

const isOpen = computed({
  get: () => props.open,
  set: (val: boolean) => emit('update:open', val)
})

const defaultForm: UtilityRateItem = {
  propertyId: 'prop-01',
  propertyName: 'Sunrise Luxury Apartment',
  utilityType: 'electricity',
  billingMethod: 'metered',
  ratePerUnit: 0.25,
  unitName: 'kWh',
  currency: 'USD',
  effectiveDate: new Date().toISOString().split('T')[0] ?? '2026-11-01',
  note: 'អត្រាតម្លៃផ្លូវការថ្មី'
}

const form = ref<UtilityRateItem>({ ...defaultForm })

watch(
  () => props.rate,
  (newVal) => {
    if (newVal) {
      form.value = JSON.parse(JSON.stringify(newVal))
    } else {
      form.value = { ...defaultForm }
    }
  },
  { immediate: true }
)

const propertyOptions = [
  { label: 'Sunrise Luxury Apartment', value: 'prop-01' },
  { label: 'TK Star Condominium', value: 'prop-02' },
  { label: 'BKK1 Residence', value: 'prop-03' },
  { label: 'Sensok Green Villa', value: 'prop-04' }
]

const utilityTypeOptions = [
  { label: '⚡ អគ្គិសនី (Electricity - $/kWh)', value: 'electricity' },
  { label: '💧 ទឹកស្អាត (Water)', value: 'water' },
  { label: '🗑️ សេវាសំរាម (Garbage - $/month)', value: 'garbage' },
  { label: '🌐 សេវាអ៊ីនធឺណិត (WiFi/Internet - $/month)', value: 'internet' }
]

const waterMethodOptions = [
  { label: '💧 គិតតាមកុងទ័រម៉ែត្រគូប (By m³ - ឧ. $0.60/m³)', value: 'metered' },
  { label: '👥 គិតតាមចំនួនមនុស្ស (Per Person - ឧ. 8,000៛ ឬ 10,000៛/នាក់)', value: 'per_person' },
  { label: '🚪 គិតម៉ៅដាច់តាមបន្ទប់ (Flat Rate per Room - ឧ. $5/បន្ទប់)', value: 'fixed_room' }
]

const currencyOptions = [
  { label: 'USD ($)', value: 'USD' },
  { label: 'KHR (៛)', value: 'KHR' }
]

function onWaterMethodChange() {
  if (form.value.utilityType !== 'water') return

  if (form.value.billingMethod === 'per_person') {
    form.value.unitName = 'នាក់'
    if (form.value.currency === 'KHR') {
      form.value.ratePerUnit = 10000
    } else {
      form.value.ratePerUnit = 2.50
    }
    form.value.note = 'គិតថ្លៃទឹកតាមចំនួនអ្នកស្នាក់នៅជាក់ស្តែងក្នុងបន្ទប់'
  } else if (form.value.billingMethod === 'fixed_room') {
    form.value.unitName = 'បន្ទប់'
    form.value.ratePerUnit = form.value.currency === 'KHR' ? 20000 : 5.00
    form.value.note = 'គិតថ្លៃទឹកម៉ៅដាច់ប្រចាំបន្ទប់'
  } else {
    form.value.billingMethod = 'metered'
    form.value.unitName = 'm³'
    form.value.ratePerUnit = form.value.currency === 'KHR' ? 2500 : 0.60
    form.value.note = 'គិតតាមលេខកុងទ័រជាក់ស្តែង'
  }
}

watch(
  () => form.value.utilityType,
  (val) => {
    if (val === 'electricity') {
      form.value.billingMethod = 'metered'
      form.value.unitName = 'kWh'
      form.value.ratePerUnit = 0.25
    } else if (val === 'water') {
      if (!form.value.billingMethod) form.value.billingMethod = 'metered'
      onWaterMethodChange()
    } else {
      form.value.billingMethod = 'fixed_room'
      form.value.unitName = 'ខែ'
      form.value.ratePerUnit = 5.00
    }
  }
)

function handleSubmit() {
  const found = propertyOptions.find((p) => p.value === form.value.propertyId)
  if (found) {
    form.value.propertyName = found.label
  }

  emit('save', { ...form.value })
  isOpen.value = false
}
</script>

<template>
  <Dialog v-model:open="isOpen">
    <DialogContent class="sm:max-w-[500px] p-0 overflow-hidden bg-white rounded-2xl shadow-xl">
      <DialogHeader class="p-6 pb-4 border-b border-slate-100 bg-slate-50/50">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
            <DollarSign class="h-5 w-5" />
          </div>
          <div>
            <DialogTitle class="text-base font-bold text-slate-900">
              កំណត់តម្លៃថ្លៃសេវាទឹក-ភ្លើង
            </DialogTitle>
            <DialogDescription class="text-xs text-slate-500 mt-0.5">
              រក្សាទុកអត្រាតម្លៃប្រចាំអគារ ជាមួយនឹងកាលបរិច្ឆេទអនុវត្តជាក់លាក់
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>

      <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
        <!-- Property Selection -->
        <div class="space-y-1.5">
          <label class="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <Building2 class="h-3.5 w-3.5 text-slate-400" /> អចលនទ្រព្យ (Property) *
          </label>
          <AppSelect
            v-model="form.propertyId"
            :options="propertyOptions"
            size="sm"
          />
        </div>

        <!-- Utility Type -->
        <div class="space-y-1.5">
          <label class="text-xs font-semibold text-slate-700">ប្រភេទសេវា (Utility Type) *</label>
          <AppSelect
            v-model="form.utilityType"
            :options="utilityTypeOptions"
            size="sm"
          />
        </div>

        <!-- Water Specific Method Selector -->
        <div
          v-if="form.utilityType === 'water'"
          class="space-y-2 p-3.5 bg-sky-50/70 border border-sky-200/80 rounded-xl"
        >
          <label class="text-xs font-semibold text-sky-950 flex items-center justify-between">
            <span>របៀបគិតថ្លៃទឹកស្អាត (Charging Method) *</span>
          </label>
          <AppSelect
            v-model="form.billingMethod"
            :options="waterMethodOptions"
            size="sm"
            @change="onWaterMethodChange"
          />
          <p class="text-[11px] text-sky-700/90 mt-1 leading-relaxed">
            💡 <b>ចំណាំ៖</b> ជ្រើសរើស "គិតតាមចំនួនមនុស្ស" ប្រសិនបើអគារគ្មានកុងទ័រទឹកតាមបន្ទប់ (ឧ. គិត ៨,០០០៛ ឬ ១០,០០០៛ ក្នុង ១ នាក់/ខែ)។
          </p>
        </div>

        <!-- Rate & Currency -->
        <div class="grid grid-cols-2 gap-3 p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl">
          <div class="space-y-1.5">
            <label class="text-xs font-medium text-slate-700">
              តម្លៃក្នុង ១ {{ form.unitName }} *
            </label>
            <div class="relative">
              <Input
                v-model.number="form.ratePerUnit"
                type="number"
                step="0.01"
                min="0"
                class="h-9 text-xs font-bold font-mono bg-white"
                required
              />
            </div>
          </div>
          <div class="space-y-1.5">
            <label class="text-xs font-medium text-slate-700">រូបិយប័ណ្ណ (Currency)</label>
            <AppSelect
              v-model="form.currency"
              :options="currencyOptions"
              size="sm"
            />
          </div>
        </div>

        <!-- Effective Date Notice -->
        <div class="space-y-1.5">
          <label class="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <Calendar class="h-3.5 w-3.5 text-slate-400" /> ថ្ងៃចាប់ផ្តើមអនុវត្ត (Effective Date) *
          </label>
          <AppDatePicker
            v-model="form.effectiveDate"
            placeholder="ជ្រើសរើសថ្ងៃចាប់ផ្តើមអនុវត្ត"
          />
          <p class="text-[11px] text-slate-500 mt-1">
            * តម្លៃចាស់មុនកាលបរិច្ឆេទនេះ នឹងត្រូវបានរក្សាទុកដដែល មិនធ្វើឲ្យប៉ះពាល់ដល់វិក្កយបត្រខែចាស់ឡើយ។
          </p>
        </div>

        <!-- Notes -->
        <div class="space-y-1.5">
          <label class="text-xs font-semibold text-slate-700">មូលហេតុ ឬចំណាំ (Reason/Notes)</label>
          <Input v-model="form.note" placeholder="ឧ. តម្លៃថ្មីតាមការជូនដំណឹងពីអគ្គិសនីកម្ពុជា..." class="h-9 text-xs" />
        </div>
      </form>

      <DialogFooter class="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
        <Button variant="ghost" size="sm" @click="isOpen = false">
          បោះបង់
        </Button>
        <Button variant="primary" size="sm" @click="handleSubmit">
          <CheckCircle2 class="h-4 w-4 mr-1.5" />
          រក្សាទុកអត្រាតម្លៃ
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>

