import axios from 'axios'
import ApiService from './apiService'

export interface ApiErrorBody {
  code: string
  message: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  error: ApiErrorBody | null
  timestamp: string
}

export class ApiRequestError extends Error {
  readonly status: number
  readonly code: string

  constructor(status: number, code: string, message: string) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = status
    this.code = code
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isApiResponse(value: unknown): value is ApiResponse<unknown> {
  return (
    isRecord(value) &&
    typeof value.success === 'boolean' &&
    'data' in value &&
    'error' in value
  )
}

function errorFromBody(status: number, body: unknown, fallback: string): ApiRequestError {
  if (isApiResponse(body) && body.error?.message) {
    return new ApiRequestError(status, body.error.code || String(status), body.error.message)
  }
  return new ApiRequestError(status, String(status), fallback)
}

async function readErrorBody(data: unknown): Promise<unknown> {
  if (typeof Blob !== 'undefined' && data instanceof Blob) {
    const text = await data.text()
    if (!text) {
      return null
    }
    try {
      return JSON.parse(text) as unknown
    } catch {
      return null
    }
  }
  return data
}

async function toApiRequestError(error: unknown, fallback: string): Promise<ApiRequestError> {
  if (error instanceof ApiRequestError) {
    return error
  }
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return new ApiRequestError(0, 'NETWORK', 'Could not reach the dummy API.')
    }
    const status = error.response.status
    const body = await readErrorBody(error.response.data)
    return errorFromBody(
      status,
      body,
      status === 404 ? 'Record not found.' : fallback,
    )
  }
  if (error instanceof Error && error.message) {
    return new ApiRequestError(0, 'REQUEST', error.message)
  }
  return new ApiRequestError(0, 'REQUEST', fallback)
}

function unwrap<T>(body: unknown, status: number): T {
  if (body === null || body === undefined || body === '') {
    return undefined as T
  }
  if (!isApiResponse(body)) {
    throw new ApiRequestError(status, 'INVALID_RESPONSE', 'Unexpected API response.')
  }
  if (!body.success) {
    throw errorFromBody(status, body, 'Request failed.')
  }
  return body.data as T
}

export async function apiGet<T>(path: string, params?: Record<string, unknown>): Promise<T> {
  try {
    const body = await ApiService.get<ApiResponse<T>>(path, params)
    return unwrap<T>(body, 200)
  } catch (error) {
    throw await toApiRequestError(error, 'Request failed.')
  }
}

export async function apiPost<T>(path: string, data?: unknown): Promise<T> {
  try {
    const body = await ApiService.post<ApiResponse<T>>(path, data)
    return unwrap<T>(body, 200)
  } catch (error) {
    throw await toApiRequestError(error, 'Request failed.')
  }
}

export async function apiPut<T>(path: string, data?: unknown): Promise<T> {
  try {
    const body = await ApiService.put<ApiResponse<T>>(path, data)
    return unwrap<T>(body, 200)
  } catch (error) {
    throw await toApiRequestError(error, 'Request failed.')
  }
}

export async function apiDelete<T>(path: string): Promise<T> {
  try {
    const body = await ApiService.delete<ApiResponse<T>>(path)
    return unwrap<T>(body, 200)
  } catch (error) {
    throw await toApiRequestError(error, 'Request failed.')
  }
}

export async function apiDownload(path: string, filename: string): Promise<void> {
  try {
    const blob = await ApiService.downloadBlob(path)
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.append(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  } catch (error) {
    throw await toApiRequestError(error, 'Download failed.')
  }
}

export function apiErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiRequestError) {
    return error.message
  }
  if (error instanceof Error && error.message) {
    return error.message
  }
  return fallback
}
