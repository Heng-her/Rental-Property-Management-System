export type InvoiceThemeId = 'indigo' | 'amber' | 'corporate' | 'emerald' | 'rose' | 'slate'

export interface InvoiceTheme {
  id: InvoiceThemeId
  nameKh: string
  nameEn: string
  tagline: string
  previewDot: string
  previewBg: string
  previewBorder: string
  
  // Decorative top bar gradient
  topBarGradient: string

  // Accent text colors
  accentText: string
  accentNumberText: string

  // Info card (Billed to & Room Info) - opacity 50% => 60%
  infoCardBg: string
  infoCardBorder: string

  // Table styling - opacity 50% => 60%
  tableHeaderBg: string
  tableHeaderBorder: string
  tableHeaderText: string
  tableRowHover: string
  tableBorderGrid?: boolean // Classic corporate grid border like invoice3.png

  // Total Due Highlight Card - opacity 50% => 60%
  totalBoxBg: string
  totalBoxBorder: string
  totalBoxText: string
  totalBoxAmount: string

  // Payment & Bank Card - opacity 50% => 60%
  bankCardBg: string
  bankCardBorder: string
  bankBadgeBg: string
  bankBadgeText: string

  // QR / Code Pill
  billingPeriodBg: string
}

export const INVOICE_THEMES: Record<InvoiceThemeId, InvoiceTheme> = {
  indigo: {
    id: 'indigo',
    nameKh: 'ម៉ូដ Indigo ទំនើប',
    nameEn: 'Modern Indigo',
    tagline: 'ដូចគំរូ Invoice 1 - ពណ៌ស្វាយ Indigo ទន់ភ្លន់ស្រាល (Opacity 50-60%)',
    previewDot: 'bg-indigo-500',
    previewBg: 'bg-indigo-50',
    previewBorder: 'border-indigo-300',

    topBarGradient: 'bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600',
    accentText: 'text-indigo-700',
    accentNumberText: 'text-indigo-600',

    infoCardBg: 'bg-indigo-50/60',
    infoCardBorder: 'border-indigo-100',

    tableHeaderBg: 'bg-indigo-50/60',
    tableHeaderBorder: 'border-indigo-200/80',
    tableHeaderText: 'text-indigo-900',
    tableRowHover: 'hover:bg-indigo-50/30',
    tableBorderGrid: false,

    totalBoxBg: 'bg-indigo-50/60',
    totalBoxBorder: 'border-indigo-200/80',
    totalBoxText: 'text-indigo-950',
    totalBoxAmount: 'text-indigo-700',

    bankCardBg: 'bg-indigo-50/40',
    bankCardBorder: 'border-indigo-100',
    bankBadgeBg: 'bg-indigo-100/70',
    bankBadgeText: 'text-indigo-700',

    billingPeriodBg: 'bg-indigo-100/60 text-indigo-800'
  },

  amber: {
    id: 'amber',
    nameKh: 'ម៉ូដ Warm Amber',
    nameEn: 'Golden Amber & Slate',
    tagline: 'ដូចគំរូ Invoice 2 - ពណ៌ទឹកក្រូចមាស & ផេះ កក់ក្តៅ (Opacity 50-60%)',
    previewDot: 'bg-amber-500',
    previewBg: 'bg-amber-50',
    previewBorder: 'border-amber-300',

    topBarGradient: 'bg-gradient-to-r from-amber-500 via-orange-400 to-amber-600',
    accentText: 'text-amber-700',
    accentNumberText: 'text-amber-600',

    infoCardBg: 'bg-amber-50/60',
    infoCardBorder: 'border-amber-200/70',

    tableHeaderBg: 'bg-amber-50/60',
    tableHeaderBorder: 'border-amber-200/80',
    tableHeaderText: 'text-amber-950',
    tableRowHover: 'hover:bg-amber-50/30',
    tableBorderGrid: false,

    totalBoxBg: 'bg-amber-50/60',
    totalBoxBorder: 'border-amber-300/80',
    totalBoxText: 'text-amber-950',
    totalBoxAmount: 'text-amber-800',

    bankCardBg: 'bg-amber-50/40',
    bankCardBorder: 'border-amber-200/60',
    bankBadgeBg: 'bg-amber-100/80',
    bankBadgeText: 'text-amber-800',

    billingPeriodBg: 'bg-amber-100/60 text-amber-900'
  },

  corporate: {
    id: 'corporate',
    nameKh: 'ម៉ូដ Classic Corporate',
    nameEn: 'Navy Grid Memo',
    tagline: 'ដូចគំរូ Invoice 3 - តារាងក្រឡាផ្លូវការ បែបក្រុមហ៊ុន (Opacity 50-60%)',
    previewDot: 'bg-sky-600',
    previewBg: 'bg-sky-50',
    previewBorder: 'border-sky-300',

    topBarGradient: 'bg-gradient-to-r from-sky-600 via-blue-600 to-slate-800',
    accentText: 'text-sky-800',
    accentNumberText: 'text-sky-700',

    infoCardBg: 'bg-sky-50/60',
    infoCardBorder: 'border-sky-200/70',

    tableHeaderBg: 'bg-sky-50/60',
    tableHeaderBorder: 'border-sky-300/80',
    tableHeaderText: 'text-sky-950',
    tableRowHover: 'hover:bg-sky-50/30',
    tableBorderGrid: true, // classic grid lines

    totalBoxBg: 'bg-sky-50/60',
    totalBoxBorder: 'border-sky-200/80',
    totalBoxText: 'text-sky-950',
    totalBoxAmount: 'text-sky-800',

    bankCardBg: 'bg-sky-50/40',
    bankCardBorder: 'border-sky-200/60',
    bankBadgeBg: 'bg-sky-100/80',
    bankBadgeText: 'text-sky-800',

    billingPeriodBg: 'bg-sky-100/70 text-sky-900'
  },

  emerald: {
    id: 'emerald',
    nameKh: 'ម៉ូដ SmartRent Emerald',
    nameEn: 'Eco Green',
    tagline: 'ពណ៌បៃតងធម្មជាតិ SmartRent ស្រស់ស្រាយ និងថ្លៃថ្នូរ (Opacity 50-60%)',
    previewDot: 'bg-emerald-500',
    previewBg: 'bg-emerald-50',
    previewBorder: 'border-emerald-300',

    topBarGradient: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600',
    accentText: 'text-emerald-700',
    accentNumberText: 'text-emerald-600',

    infoCardBg: 'bg-emerald-50/60',
    infoCardBorder: 'border-emerald-200/70',

    tableHeaderBg: 'bg-emerald-50/60',
    tableHeaderBorder: 'border-emerald-200/80',
    tableHeaderText: 'text-emerald-950',
    tableRowHover: 'hover:bg-emerald-50/30',
    tableBorderGrid: false,

    totalBoxBg: 'bg-emerald-50/60',
    totalBoxBorder: 'border-emerald-300/80',
    totalBoxText: 'text-emerald-950',
    totalBoxAmount: 'text-emerald-700',

    bankCardBg: 'bg-emerald-50/40',
    bankCardBorder: 'border-emerald-200/60',
    bankBadgeBg: 'bg-emerald-100/80',
    bankBadgeText: 'text-emerald-800',

    billingPeriodBg: 'bg-emerald-100/70 text-emerald-900'
  },

  rose: {
    id: 'rose',
    nameKh: 'ម៉ូដ Elegant Rose',
    nameEn: 'Berry Coral',
    tagline: 'ពណ៌ផ្កាឈូកក្រហមស្រាល ឆើតឆាយថ្លៃថ្នូរ (Opacity 50-60%)',
    previewDot: 'bg-rose-500',
    previewBg: 'bg-rose-50',
    previewBorder: 'border-rose-300',

    topBarGradient: 'bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600',
    accentText: 'text-rose-700',
    accentNumberText: 'text-rose-600',

    infoCardBg: 'bg-rose-50/60',
    infoCardBorder: 'border-rose-200/70',

    tableHeaderBg: 'bg-rose-50/60',
    tableHeaderBorder: 'border-rose-200/80',
    tableHeaderText: 'text-rose-950',
    tableRowHover: 'hover:bg-rose-50/30',
    tableBorderGrid: false,

    totalBoxBg: 'bg-rose-50/60',
    totalBoxBorder: 'border-rose-300/80',
    totalBoxText: 'text-rose-950',
    totalBoxAmount: 'text-rose-700',

    bankCardBg: 'bg-rose-50/40',
    bankCardBorder: 'border-rose-200/60',
    bankBadgeBg: 'bg-rose-100/80',
    bankBadgeText: 'text-rose-800',

    billingPeriodBg: 'bg-rose-100/70 text-rose-900'
  },

  slate: {
    id: 'slate',
    nameKh: 'ម៉ូដ Minimalist Slate',
    nameEn: 'Ink-Friendly Monochrome',
    tagline: 'សខ្មៅ/ប្រផេះស្អាតបាត សន្សំសំចៃទឹកថ្នាំម៉ាស៊ីនព្រីន (Opacity 50-60%)',
    previewDot: 'bg-slate-500',
    previewBg: 'bg-slate-100',
    previewBorder: 'border-slate-300',

    topBarGradient: 'bg-gradient-to-r from-slate-600 via-slate-500 to-slate-700',
    accentText: 'text-slate-800',
    accentNumberText: 'text-slate-700',

    infoCardBg: 'bg-slate-50/60',
    infoCardBorder: 'border-slate-200/80',

    tableHeaderBg: 'bg-slate-100/60',
    tableHeaderBorder: 'border-slate-300/80',
    tableHeaderText: 'text-slate-900',
    tableRowHover: 'hover:bg-slate-100/30',
    tableBorderGrid: false,

    totalBoxBg: 'bg-slate-100/60',
    totalBoxBorder: 'border-slate-300/80',
    totalBoxText: 'text-slate-900',
    totalBoxAmount: 'text-slate-900',

    bankCardBg: 'bg-slate-50/50',
    bankCardBorder: 'border-slate-200/70',
    bankBadgeBg: 'bg-slate-200/70',
    bankBadgeText: 'text-slate-800',

    billingPeriodBg: 'bg-slate-100 text-slate-800'
  }
}

export const INVOICE_THEME_LIST: InvoiceTheme[] = Object.values(INVOICE_THEMES)

export const DEFAULT_INVOICE_THEME_ID: InvoiceThemeId = 'indigo'

export function getInvoiceTheme(id?: string): InvoiceTheme {
  if (id && id in INVOICE_THEMES) {
    return INVOICE_THEMES[id as InvoiceThemeId]
  }
  return INVOICE_THEMES[DEFAULT_INVOICE_THEME_ID]
}
