/**
 * SmartRent Design System & Status Color Constants
 *
 * Provides standardized semantic color mappings, status badges,
 * and bilingual labels across all modules.
 */

import type { BadgeVariants } from '~/components/ui/badge'

export interface StatusConfig {
  key: string
  labelKh: string
  labelEn: string
  badgeVariant: NonNullable<BadgeVariants['variant']>
  dotClass: string
  bgSoftClass: string
  textClass: string
  borderClass: string
}

/**
 * Room Statuses
 */
export const ROOM_STATUSES: Record<string, StatusConfig> = {
  available: {
    key: 'available',
    labelKh: 'ទំនេរ',
    labelEn: 'Available',
    badgeVariant: 'outlineSuccess',
    dotClass: 'bg-emerald-500',
    bgSoftClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200'
  },
  occupied: {
    key: 'occupied',
    labelKh: 'មានអ្នកជួល',
    labelEn: 'Occupied',
    badgeVariant: 'default',
    dotClass: 'bg-emerald-600',
    bgSoftClass: 'bg-emerald-50',
    textClass: 'text-emerald-800',
    borderClass: 'border-emerald-300'
  },
  reserved: {
    key: 'reserved',
    labelKh: 'កក់ទុក',
    labelEn: 'Reserved',
    badgeVariant: 'outlineInfo',
    dotClass: 'bg-sky-500',
    bgSoftClass: 'bg-sky-50',
    textClass: 'text-sky-700',
    borderClass: 'border-sky-200'
  },
  maintenance: {
    key: 'maintenance',
    labelKh: 'កំពុងជួសជុល',
    labelEn: 'Maintenance',
    badgeVariant: 'outlineWarning',
    dotClass: 'bg-amber-500',
    bgSoftClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200'
  },
  inactive: {
    key: 'inactive',
    labelKh: 'អសកម្ម',
    labelEn: 'Inactive',
    badgeVariant: 'secondary',
    dotClass: 'bg-slate-400',
    bgSoftClass: 'bg-slate-100',
    textClass: 'text-slate-600',
    borderClass: 'border-slate-200'
  }
}

/**
 * Invoice Statuses
 */
export const INVOICE_STATUSES: Record<string, StatusConfig> = {
  paid: {
    key: 'paid',
    labelKh: 'បានទូទាត់រួច',
    labelEn: 'Paid',
    badgeVariant: 'outlineSuccess',
    dotClass: 'bg-emerald-500',
    bgSoftClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200'
  },
  partially_paid: {
    key: 'partially_paid',
    labelKh: 'ទូទាត់មួយផ្នែក',
    labelEn: 'Partially Paid',
    badgeVariant: 'outlineWarning',
    dotClass: 'bg-amber-500',
    bgSoftClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200'
  },
  issued: {
    key: 'issued',
    labelKh: 'រង់ចាំការទូទាត់',
    labelEn: 'Issued / Pending',
    badgeVariant: 'outlineInfo',
    dotClass: 'bg-sky-500',
    bgSoftClass: 'bg-sky-50',
    textClass: 'text-sky-700',
    borderClass: 'border-sky-200'
  },
  overdue: {
    key: 'overdue',
    labelKh: 'ហួសកាលកំណត់',
    labelEn: 'Overdue',
    badgeVariant: 'outlineDestructive',
    dotClass: 'bg-rose-500',
    bgSoftClass: 'bg-rose-50',
    textClass: 'text-rose-700',
    borderClass: 'border-rose-200'
  },
  draft: {
    key: 'draft',
    labelKh: 'ព្រាង',
    labelEn: 'Draft',
    badgeVariant: 'secondary',
    dotClass: 'bg-slate-400',
    bgSoftClass: 'bg-slate-100',
    textClass: 'text-slate-600',
    borderClass: 'border-slate-200'
  },
  void: {
    key: 'void',
    labelKh: 'មោឃៈ',
    labelEn: 'Void',
    badgeVariant: 'secondary',
    dotClass: 'bg-slate-400',
    bgSoftClass: 'bg-slate-100',
    textClass: 'text-slate-500',
    borderClass: 'border-slate-200'
  }
}

/**
 * Contract Statuses
 */
export const CONTRACT_STATUSES: Record<string, StatusConfig> = {
  active: {
    key: 'active',
    labelKh: 'កំពុងមានសុពលភាព',
    labelEn: 'Active',
    badgeVariant: 'outlineSuccess',
    dotClass: 'bg-emerald-500',
    bgSoftClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200'
  },
  expiring_soon: {
    key: 'expiring_soon',
    labelKh: 'ជិតផុតកំណត់',
    labelEn: 'Expiring Soon',
    badgeVariant: 'outlineWarning',
    dotClass: 'bg-amber-500',
    bgSoftClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200'
  },
  expired: {
    key: 'expired',
    labelKh: 'ផុតកំណត់',
    labelEn: 'Expired',
    badgeVariant: 'outlineDestructive',
    dotClass: 'bg-rose-500',
    bgSoftClass: 'bg-rose-50',
    textClass: 'text-rose-700',
    borderClass: 'border-rose-200'
  },
  terminated: {
    key: 'terminated',
    labelKh: 'បានបញ្ចប់មុនកាលកំណត់',
    labelEn: 'Terminated',
    badgeVariant: 'secondary',
    dotClass: 'bg-slate-400',
    bgSoftClass: 'bg-slate-100',
    textClass: 'text-slate-600',
    borderClass: 'border-slate-200'
  }
}

/**
 * Maintenance & Priority Statuses
 */
export const MAINTENANCE_PRIORITIES: Record<string, StatusConfig> = {
  low: {
    key: 'low',
    labelKh: 'ទាប',
    labelEn: 'Low',
    badgeVariant: 'secondary',
    dotClass: 'bg-slate-400',
    bgSoftClass: 'bg-slate-50',
    textClass: 'text-slate-600',
    borderClass: 'border-slate-200'
  },
  medium: {
    key: 'medium',
    labelKh: 'មធ្យម',
    labelEn: 'Medium',
    badgeVariant: 'outlineInfo',
    dotClass: 'bg-sky-500',
    bgSoftClass: 'bg-sky-50',
    textClass: 'text-sky-700',
    borderClass: 'border-sky-200'
  },
  high: {
    key: 'high',
    labelKh: 'ខ្ពស់',
    labelEn: 'High',
    badgeVariant: 'outlineWarning',
    dotClass: 'bg-amber-500',
    bgSoftClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200'
  },
  urgent: {
    key: 'urgent',
    labelKh: 'បន្ទាន់ខ្លាំង',
    labelEn: 'Urgent',
    badgeVariant: 'outlineDestructive',
    dotClass: 'bg-rose-500',
    bgSoftClass: 'bg-rose-50',
    textClass: 'text-rose-700',
    borderClass: 'border-rose-200'
  }
}

