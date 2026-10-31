import { getHealthStatus } from '../services/health.service'

export default defineEventHandler(async () => {
  return getHealthStatus()
})

