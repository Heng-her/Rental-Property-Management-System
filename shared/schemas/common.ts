import { z } from 'zod'

/**
 * Reusable schema for pagination query parameters
 */
export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
})

export type PaginationQuery = z.infer<typeof paginationSchema>

/**
 * Reusable schema for positive integer ID parameters
 */
export const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
})

export type IdParam = z.infer<typeof idParamSchema>

/**
 * Reusable schema for UUID string ID parameters
 */
export const uuidParamSchema = z.object({
  id: z.string().uuid(),
})

export type UuidParam = z.infer<typeof uuidParamSchema>

/**
 * Reusable schema for date range filtering
 */
export const dateRangeSchema = z.object({
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
})

export type DateRangeQuery = z.infer<typeof dateRangeSchema>

