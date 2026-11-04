<script setup lang="ts">
import { ChevronDown, Check } from '@lucide/vue'
import { Popover, PopoverTrigger, PopoverContent } from '~/components/ui/popover'

interface Props {
  variant?: 'default' | 'outline' | 'ghost'
  align?: 'start' | 'center' | 'end'
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
  align: 'end'
})

const { t, locale, setLocale } = useI18n()
const isOpen = ref(false)

interface LanguageOption {
  code: 'kh' | 'en'
  name: string
  subname: string
  shortLabel: string
}

const defaultLanguage: LanguageOption = {
  code: 'kh',
  name: 'ភាសាខ្មែរ',
  subname: 'Khmer',
  shortLabel: 'KH'
}

const languages: LanguageOption[] = [
  defaultLanguage,
  {
    code: 'en',
    name: 'English',
    subname: 'English (US)',
    shortLabel: 'EN'
  }
]

const currentLanguage = computed<LanguageOption>(() => {
  return languages.find(lang => lang.code === locale.value) ?? defaultLanguage
})

function changeLanguage(code: 'kh' | 'en') {
  setLocale(code)
  isOpen.value = false
}
</script>

<template>
  <Popover v-model:open="isOpen">
    <PopoverTrigger as-child>
      <button type="button" :aria-label="t('language.select')" :class="[
        'inline-flex items-center gap-2 rounded-lg border text-xs font-semibold transition-all duration-150 outline-none cursor-pointer',
        'focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-1',
        variant === 'ghost'
          ? 'border-transparent bg-transparent hover:bg-slate-100 text-slate-700 px-2 py-1.5'
          : 'border-slate-200/90 bg-white px-2.5 py-1.5 text-slate-700 shadow-2xs hover:bg-slate-50 hover:border-slate-300'
      ]">
        <!-- Current Language Flag -->
        <span class="flex items-center shrink-0">
          <!-- Cambodia Flag SVG -->
          <svg v-if="currentLanguage.code === 'kh'"
            class="h-3.5 w-5 rounded-xs shadow-2xs border border-slate-200/60 overflow-hidden shrink-0"
            viewBox="0 0 24 16" fill="none">
            <rect width="24" height="16" fill="#032EA6" />
            <rect y="4" width="24" height="8" fill="#E01A22" />
            <!-- Angkor Wat silhouette -->
            <path
              d="M6 11.5h12v.6H6z M7.5 10.5h9v.6h-9z M8.2 10.5l.9-3.2.9 3.2z M11.1 10.5l.9-4.2.9 4.2z M14 10.5l.9-3.2.9 3.2z"
              fill="#FFFFFF" />
          </svg>

          <!-- UK Flag SVG -->
          <svg v-else class="h-3.5 w-5 rounded-xs shadow-2xs border border-slate-200/60 overflow-hidden shrink-0"
            viewBox="0 0 24 16" fill="none">
            <rect width="24" height="16" fill="#012169" />
            <path d="M0 0l24 16m0-16L0 16" stroke="#FFFFFF" stroke-width="2.5" />
            <path d="M0 0l24 16m0-16L0 16" stroke="#C8102E" stroke-width="1.5" />
            <path d="M12 0v16M0 8h24" stroke="#FFFFFF" stroke-width="4.5" />
            <path d="M12 0v16M0 8h24" stroke="#C8102E" stroke-width="2.5" />
          </svg>
        </span>

        <!-- Current Language Text -->
        <span class="text-xs font-semibold text-slate-800">
          {{ currentLanguage.shortLabel }}
        </span>

        <!-- Dropdown arrow -->
        <ChevronDown :class="[
          'h-3.5 w-3.5 text-slate-400 transition-transform duration-200',
          isOpen ? 'rotate-180 text-emerald-600' : ''
        ]" />
      </button>
    </PopoverTrigger>

    <PopoverContent :align="align" :side-offset="8"
      class="w-56 p-1.5 rounded-xl border border-slate-200 bg-white text-slate-900 shadow-xl">
      <div class="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
        {{ t('language.select') }}
      </div>

      <div class="space-y-1.5">
        <button v-for="lang in languages" :key="lang.code" type="button" @click="changeLanguage(lang.code)" :class="[
          'w-full flex items-center justify-between gap-3 px-2.5 py-1 rounded-lg text-xs transition text-left cursor-pointer',
          locale === lang.code
            ? 'bg-emerald-50 text-emerald-900 font-semibold ring-1 ring-emerald-500/20'
            : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
        ]">
          <div class="flex items-center gap-2.5 min-w-0">
            <!-- Flag -->
            <span class="flex items-center shrink-0">
              <svg v-if="lang.code === 'kh'"
                class="h-4 w-5.5 rounded-xs shadow-2xs border border-slate-200/60 overflow-hidden shrink-0"
                viewBox="0 0 24 16" fill="none">
                <rect width="24" height="16" fill="#032EA6" />
                <rect y="4" width="24" height="8" fill="#E01A22" />
                <path
                  d="M6 11.5h12v.6H6z M7.5 10.5h9v.6h-9z M8.2 10.5l.9-3.2.9 3.2z M11.1 10.5l.9-4.2.9 4.2z M14 10.5l.9-3.2.9 3.2z"
                  fill="#FFFFFF" />
              </svg>
              <svg v-else class="h-4 w-5.5 rounded-xs shadow-2xs border border-slate-200/60 overflow-hidden shrink-0"
                viewBox="0 0 24 16" fill="none">
                <rect width="24" height="16" fill="#012169" />
                <path d="M0 0l24 16m0-16L0 16" stroke="#FFFFFF" stroke-width="2.5" />
                <path d="M0 0l24 16m0-16L0 16" stroke="#C8102E" stroke-width="1.5" />
                <path d="M12 0v16M0 8h24" stroke="#FFFFFF" stroke-width="4.5" />
                <path d="M12 0v16M0 8h24" stroke="#C8102E" stroke-width="2.5" />
              </svg>
            </span>

            <!-- Labels -->
            <div class="flex flex-col min-w-0">
              <span class="truncate font-medium text-slate-900">
                {{ lang.name }}
              </span>
              <span class="text-[10px] text-slate-500 font-normal">
                {{ lang.subname }}
              </span>
            </div>
          </div>

          <!-- Active Checkmark -->
          <Check v-if="locale === lang.code" class="h-4 w-4 text-emerald-600 shrink-0" />
        </button>
      </div>
    </PopoverContent>
  </Popover>
</template>
