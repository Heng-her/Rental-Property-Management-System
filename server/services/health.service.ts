export interface HealthStatus {
  status: 'ok'
  service: string
  version: string
  environment: string
  timestamp: string
  uptimeSeconds: number
}

export function getHealthStatus(): HealthStatus {
  return {
    status: 'ok',
    service: 'SmartRent Property Management API',
    version: '0.1.0',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
  }
}

