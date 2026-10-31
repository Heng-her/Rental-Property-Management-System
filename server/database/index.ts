import { drizzle, type MySql2Database } from 'drizzle-orm/mysql2'
import mysql from 'mysql2/promise'
import * as schema from './schema/index'

let pool: mysql.Pool | null = null
let dbInstance: MySql2Database<typeof schema> | null = null

/**
 * Returns connection configuration from DATABASE_URL environment variable.
 * Returns empty string if not configured.
 */
export function getDatabaseUrl(): string {
  return process.env.DATABASE_URL || ''
}

/**
 * Get or initialize the MySQL connection pool.
 */
export function getDatabasePool(): mysql.Pool {
  if (!pool) {
    const connectionUri = getDatabaseUrl()
    if (!connectionUri) {
      throw new Error('DATABASE_URL environment variable is not defined in .env')
    }
    pool = mysql.createPool({
      uri: connectionUri,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      enableKeepAlive: true,
      keepAliveInitialDelay: 0,
    })
  }
  return pool
}

/**
 * Get or initialize the Drizzle ORM client.
 */
export function getDatabase(): MySql2Database<typeof schema> {
  if (!dbInstance) {
    const activePool = getDatabasePool()
    dbInstance = drizzle(activePool, { schema, mode: 'default' })
  }
  return dbInstance
}

/**
 * Test connectivity to the MySQL database.
 * Returns status and message without throwing unhandled exceptions.
 */
export async function testDatabaseConnection(): Promise<{ ok: boolean; message: string }> {
  try {
    const connectionUri = getDatabaseUrl()
    if (!connectionUri) {
      return {
        ok: false,
        message: 'Database connection failed: DATABASE_URL is not configured in .env',
      }
    }
    const activePool = getDatabasePool()
    const connection = await activePool.getConnection()
    try {
      await connection.ping()
      return { ok: true, message: 'Database connection successful.' }
    } finally {
      connection.release()
    }
  } catch (error: any) {
    return {
      ok: false,
      message: `Database connection failed: ${error?.message || String(error)}`,
    }
  }
}

/**
 * Gracefully close the MySQL connection pool (useful for shutdown and tests).
 */
export async function closeDatabasePool(): Promise<void> {
  if (pool) {
    await pool.end()
    pool = null
    dbInstance = null
  }
}

// Export db proxy for ergonomic direct usage
export const db = new Proxy({} as MySql2Database<typeof schema>, {
  get(_target, prop) {
    const instance = getDatabase()
    const value = Reflect.get(instance, prop)
    return typeof value === 'function' ? value.bind(instance) : value
  },
})

export { schema }
