import dotenv from 'dotenv'
import { testDatabaseConnection, closeDatabasePool } from '../database/index'

dotenv.config({ path: ['.env.local', '.env'] })

async function run() {
  console.log('Testing MySQL Database Connection...')
  const result = await testDatabaseConnection()
  if (result.ok) {
    console.log('✅ Connection Successful:', result.message)
  } else {
    console.error('❌ Connection Failed:', result.message)
  }
  await closeDatabasePool()
  process.exit(result.ok ? 0 : 1)
}

run().catch((err) => {
  console.error('Fatal Error:', err)
  process.exit(1)
})

