import type { AxiosRequestConfig } from 'axios'
import apiClient from './axios'

export class ApiService {
  static async get<T>(
    url: string,
    params?: Record<string, unknown>,
    config?: AxiosRequestConfig,
  ): Promise<T> {
    const response = await apiClient.get<T>(url, {
      ...config,
      params: {
        ...(config?.params ?? {}),
        ...(params ?? {}),
      },
    })
    return response.data
  }

  static async post<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await apiClient.post<T>(url, data, config)
    return response.data
  }

  static async put<T>(url: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    const response = await apiClient.put<T>(url, data, config)
    return response.data
  }

  static async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await apiClient.delete<T>(url, config)
    return response.data
  }

  static async downloadBlob(url: string, config?: AxiosRequestConfig): Promise<Blob> {
    const response = await apiClient.get(url, {
      ...config,
      responseType: 'blob',
      headers: {
        Accept: '*/*',
        ...(config?.headers ?? {}),
      },
    })
    return response.data as Blob
  }
}

export default ApiService
