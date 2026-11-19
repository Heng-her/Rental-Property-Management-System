/**
 * Standard API Response envelope
 */
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

/**
 * Standard Paginated Response envelope
 */
export interface PaginatedResponse<T = unknown> {
  items: T[]
  meta: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export * from './invoice'


