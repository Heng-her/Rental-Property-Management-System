import type { Component } from 'vue'
import {
  DoorOpen,
  BedDouble,
  Bed,
  Home,
  Building2,
  Crown,
  Sparkles,
  Armchair,
  KeyRound,
  Warehouse,
  Store,
  Briefcase
} from '@lucide/vue'

export interface RoomIconOption {
  id: string
  labelKh: string
  labelEn: string
  icon: Component
}

export const ROOM_ICON_OPTIONS: RoomIconOption[] = [
  { id: 'DoorOpen', labelKh: 'បន្ទប់ទូទៅ', labelEn: 'Standard Room', icon: DoorOpen },
  { id: 'BedDouble', labelKh: 'គ្រែពីរ', labelEn: 'Double Bed', icon: BedDouble },
  { id: 'Bed', labelKh: 'គ្រែទោល', labelEn: 'Single Bed', icon: Bed },
  { id: 'Home', labelKh: 'ស្ទូឌីយោ', labelEn: 'Studio', icon: Home },
  { id: 'Building2', labelKh: 'អាផាតមិន', labelEn: 'Apartment', icon: Building2 },
  { id: 'Crown', labelKh: 'Penthouse', labelEn: 'Penthouse', icon: Crown },
  { id: 'Sparkles', labelKh: 'បន្ទប់ VIP', labelEn: 'VIP Suite', icon: Sparkles },
  { id: 'Armchair', labelKh: 'បន្ទប់សម្រាក', labelEn: 'Lounge', icon: Armchair },
  { id: 'KeyRound', labelKh: 'បន្ទប់ជួល', labelEn: 'Rental Unit', icon: KeyRound },
  { id: 'Warehouse', labelKh: 'ឃ្លាំង', labelEn: 'Storage', icon: Warehouse },
  { id: 'Store', labelKh: 'ហាង', labelEn: 'Shop', icon: Store },
  { id: 'Briefcase', labelKh: 'ការិយាល័យ', labelEn: 'Office', icon: Briefcase }
]

export const ROOM_ICON_MAP: Record<string, Component> = {
  DoorOpen,
  BedDouble,
  Bed,
  Home,
  Building2,
  Crown,
  Sparkles,
  Armchair,
  KeyRound,
  Warehouse,
  Store,
  Briefcase
}

export function getRoomIcon(iconName?: string, roomType?: string): Component {
  if (iconName && ROOM_ICON_MAP[iconName]) {
    return ROOM_ICON_MAP[iconName]
  }
  if (roomType) {
    const lower = roomType.toLowerCase()
    if (lower.includes('penthouse') || lower.includes('vip')) return Crown
    if (lower.includes('2 bed') || lower.includes('double')) return BedDouble
    if (lower.includes('1 bed') || lower.includes('single')) return Bed
    if (lower.includes('studio')) return Home
  }
  return DoorOpen
}
