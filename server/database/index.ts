import { drizzle, type DrizzleD1Database } from 'drizzle-orm/d1'
import type { H3Event } from 'h3'
import type { D1Database } from '@cloudflare/workers-types'
import * as schema from './schema/index'

export type DatabaseInstance = DrizzleD1Database<typeof schema>

/**
 * Access the Cloudflare D1 database instance.
 *
 * In Cloudflare Pages / Workers runtime:
 * The D1 database binding configured as "DB" in wrangler.toml is available
 * under event.context.cloudflare.env.DB.
 */
export function useDrizzle(event?: H3Event): DatabaseInstance {
  const cloudflareEnv = event?.context?.cloudflare?.env as { DB?: D1Database } | undefined
  const d1 = cloudflareEnv?.DB
    || (globalThis as unknown as { DB?: D1Database })?.DB
    || (process.env as unknown as { DB?: D1Database })?.DB

  if (d1) {
    return drizzle(d1, { schema })
  }

  throw new Error(
    'Cloudflare D1 binding "DB" is not available. Please ensure your D1 database is bound to "DB" in wrangler.toml or the Cloudflare Dashboard.'
  )
}

/**
 * Convenience helper to get database instance.
 */
export function getDatabase(event?: H3Event): DatabaseInstance {
  return useDrizzle(event)
}

/**
 * Test connectivity to Cloudflare D1 database.
 */
export async function testDatabaseConnection(event?: H3Event): Promise<{ ok: boolean; message: string }> {
  try {
    const db = getDatabase(event)
    await db.run('SELECT 1;')
    return { ok: true, message: 'Cloudflare D1 database connection successful' }
  } catch (error: any) {
    return { ok: false, message: error?.message || 'Failed to connect to Cloudflare D1' }
  }
}
