import axios from 'axios'

function optionalEnv(value: string | undefined): string {
  return typeof value === 'string' ? value.trim() : ''
}

function resolveApiBaseUrl(): string {
  const proxyServerUrl = optionalEnv(import.meta.env.VITE_PROXY_SERVER_URL).replace(/\/+$/, '')
  const proxyPrefix = optionalEnv(import.meta.env.VITE_PROXY_SERVER_PREFIX).replace(/^\/+|\/+$/g, '')
  if (proxyServerUrl.length > 0 && proxyPrefix.length > 0) {
    return `${proxyServerUrl}/${proxyPrefix}`
  }
  if (proxyPrefix.length > 0) {
    return `/${proxyPrefix}`
  }
  return optionalEnv(import.meta.env.VITE_API_BASE_URL).replace(/\/$/, '') || '/api'
}

const apiClient = axios.create({
  baseURL: resolveApiBaseUrl(),
  timeout: 60000,
  headers: {
    Accept: 'application/json',
  },
})

export default apiClient
