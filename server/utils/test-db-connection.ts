import { execSync } from 'child_process'

async function run() {
  console.log('Testing Cloudflare D1 Database Connection (Local)...')
  try {
    const output = execSync('npx wrangler d1 execute smartrent-db --local --command "SELECT 1 as connected;"', {
      encoding: 'utf-8',
      stdio: ['pipe', 'pipe', 'inherit']
    })
    console.log(output)
    console.log('✅ Cloudflare D1 Connection Successful!')
    process.exit(0)
  } catch (error: any) {
    console.error('❌ Cloudflare D1 Connection Failed:', error?.message)
    process.exit(1)
  }
}

run().catch((err) => {
  console.error('Fatal Error:', err)
  process.exit(1)
})
