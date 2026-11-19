export type InvoiceStatus = 'Draft' | 'Issued' | 'Partially Paid' | 'Paid' | 'Overdue' | 'Void'

export type InvoiceItemType =
  | 'rent'
  | 'electricity'
  | 'water'
  | 'trash'
  | 'wifi'
  | 'parking'
  | 'maintenance'
  | 'discount'
  | 'other'

export interface InvoiceItem {
  id: string
  invoiceId?: string
  description: string
  type: InvoiceItemType
  quantity: number
  unitPrice: number
  amount: number
  unitName?: string
  prevReading?: number
  currentReading?: number
}

export interface InvoicePaymentRecord {
  id: string
  invoiceId: string
  paymentDate: string
  amount: number
  paymentMethod: 'cash' | 'aba_khqr' | 'bank_transfer' | 'wing' | 'other'
  transactionRef?: string
  recordedBy?: string
  note?: string
}

export interface BankAccountInfo {
  bankName: string
  accountName: string
  accountNumber: string
  khqrPayload?: string
  qrCodeUrl?: string
}

export interface Invoice {
  id: string
  invoiceNumber: string // e.g. INV-202611-001
  propertyId: string
  propertyName: string
  propertyAddress: string
  propertyPhone: string
  propertyEmail?: string
  roomId: string
  roomNumber: string
  floorNumber?: number
  tenantId: string
  tenantName: string
  tenantPhone: string
  tenantEmail?: string
  billingPeriod: string // YYYY-MM e.g. '2026-11'
  issueDate: string // YYYY-MM-DD
  dueDate: string // YYYY-MM-DD
  items: InvoiceItem[]
  subtotal: number
  taxRate?: number
  taxAmount?: number
  discountAmount?: number
  totalAmount: number
  paidAmount: number
  outstandingAmount: number
  status: InvoiceStatus
  note?: string
  bankInfo?: BankAccountInfo
  payments?: InvoicePaymentRecord[]
  createdAt: string
  updatedAt?: string
}
