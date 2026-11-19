<script setup lang="ts">
import { Palette, Check, Sparkles } from '@lucide/vue'
import Button from '~/components/ui/button/Button.vue'
import Badge from '~/components/ui/badge/Badge.vue'
import {
  type InvoiceThemeId,
  INVOICE_THEME_LIST
} from './invoiceThemes'

const props = defineProps<{
  modelValue: InvoiceThemeId
}>()

const emit = defineEmits<{
  'update:modelValue': [val: InvoiceThemeId]
}>()

function selectTheme(themeId: InvoiceThemeId) {
  emit('update:modelValue', themeId)
}
</script>

<template>
  <div class="rounded-2xl border border-slate-200/80 bg-white p-3.5 sm:p-4 shadow-xs print:hidden">
    <!-- Header of Theme Selector -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
      <div class="flex items-center gap-2">
        <div class="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
          <Palette class="h-4 w-4" />
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h3 class="text-xs sm:text-sm font-bold text-slate-900">
              រចនាប័ទ្ម និងពណ៌វិក្កយបត្រ (Invoice Theme & Style)
            </h3>
            <Badge variant="secondary" class="text-[10px] font-normal px-1.5 py-0">
              Opacity 50% - 60%
            </Badge>
          </div>
          <p class="text-[11px] text-slate-500">
            ជ្រើសរើសម៉ូដដែលលោកអ្នក និងភ្ញៀវពេញចិត្ត (ពណ៌ស្រាលទន់ភ្នែក ងាយស្រួលអាន និងសន្សំទឹកថ្នាំ)
          </p>
        </div>
      </div>

      <div class="text-[11px] text-slate-400 italic hidden sm:block">
        * បង្ហាញលើ Preview ភ្លាមៗ និងរក្សាទុកស្វ័យប្រវត្តិ
      </div>
    </div>

    <!-- Theme Selection Grid / Row -->
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-2.5 pt-3">
      <div
        v-for="t in INVOICE_THEME_LIST"
        :key="t.id"
        class="relative"
      >
        <Button
          :variant="modelValue === t.id ? 'primary' : 'outline'"
          size="sm"
          :class="[
            'w-full h-auto py-2.5 px-2.5 flex flex-col items-start justify-start text-left rounded-xl transition-all',
            modelValue === t.id
              ? 'ring-2 ring-offset-1 ring-slate-800 shadow-xs'
              : 'hover:bg-slate-50/80 border-slate-200/90 text-slate-700'
          ]"
          @click="selectTheme(t.id)"
        >
          <!-- Top row of the card: color dot + active checkmark -->
          <div class="flex items-center justify-between w-full mb-1.5">
            <div class="flex items-center gap-1.5">
              <span
                :class="['h-3.5 w-3.5 rounded-full shrink-0 shadow-2xs border border-white', t.previewDot]"
              />
              <span
                v-if="t.tableBorderGrid"
                class="text-[9px] font-mono uppercase px-1 rounded bg-sky-100 text-sky-800"
              >
                Grid
              </span>
            </div>
            <Check
              v-if="modelValue === t.id"
              class="h-3.5 w-3.5 text-white shrink-0"
            />
          </div>

          <!-- Title & Subtitle -->
          <span
            :class="[
              'text-[11px] sm:text-xs font-bold leading-tight block truncate w-full',
              modelValue === t.id ? 'text-white' : 'text-slate-900'
            ]"
          >
            {{ t.nameKh }}
          </span>
          <span
            :class="[
              'text-[10px] block truncate w-full mt-0.5',
              modelValue === t.id ? 'text-slate-200' : 'text-slate-400'
            ]"
          >
            {{ t.nameEn }}
          </span>
        </Button>
      </div>
    </div>
  </div>
</template>
