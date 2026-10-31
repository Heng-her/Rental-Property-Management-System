import dotenv from 'dotenv'
import { defineConfig } from 'drizzle-kit'

dotenv.config({ path: ['.env.local', '.env'] })

export default defineConfig({
  dialect: 'mysql',
  schema: './server/database/schema/index.ts',
  out: './drizzle',
  dbCredentials: {
    url: process.env.DATABASE_URL || '',
  },
  strict: true,
  verbose: true,
})
