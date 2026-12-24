import { existsSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnvFile } from 'node:process'

const __dirname = dirname(fileURLToPath(import.meta.url))
const rootDir = resolve(__dirname, '..')

export function loadPropertyFiles() {
  const mode = process.env.NODE_ENV === 'production' ? 'production' : 'development'
  const files = ['.env', `.env.${mode}`]

  for (const file of files) {
    const path = resolve(rootDir, file)
    if (existsSync(path)) {
      loadEnvFile(path)
    }
  }
}

export function readServerProps() {
  loadPropertyFiles()
  const prefix = (process.env.VITE_PROXY_SERVER_PREFIX || 'api').replace(/^\/+|\/+$/g, '')
  return {
    port: Number(process.env.PORT || 3000),
    apiPrefix: `/${prefix || 'api'}`,
    backendApiUrl: process.env.VITE_API_BASE_URL || 'http://127.0.0.1:8080',
  }
}
