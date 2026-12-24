import { apiDelete, apiDownload, apiGet, apiPost, apiPut } from './client'
import type {
  MouldingReportListQuery,
  MouldingReportListResponse,
  MouldingReportSaveRequest,
  MouldingReportView,
} from '@/features/moulding/types/mouldingReport.types'

const BASE = '/moulding-reports'

function listParams(query: MouldingReportListQuery): Record<string, unknown> {
  const params: Record<string, unknown> = {}
  if (query.machineCode?.trim()) {
    params.machineCode = query.machineCode.trim()
  }
  if (query.machineType?.trim()) {
    params.machineType = query.machineType.trim()
  }
  if (query.shift) {
    params.shift = query.shift
  }
  if (query.reportDate) {
    params.reportDate = query.reportDate
  }
  if (query.createdAt) {
    params.createdAt = query.createdAt
  }
  if (query.page != null) {
    params.page = query.page
  }
  if (query.size != null) {
    params.size = query.size
  }
  if (query.sortBy) {
    params.sortBy = query.sortBy
  }
  if (query.sortDirection) {
    params.sortDirection = query.sortDirection
  }
  return params
}

export function listMouldingReports(
  query: MouldingReportListQuery = {},
): Promise<MouldingReportListResponse> {
  return apiGet<MouldingReportListResponse>(`${BASE}/list`, listParams(query))
}

export function viewMouldingReport(id: number): Promise<MouldingReportView> {
  return apiGet<MouldingReportView>(`${BASE}/${id}/view`)
}

export function addMouldingReport(
  request: MouldingReportSaveRequest,
): Promise<MouldingReportView> {
  return apiPost<MouldingReportView>(`${BASE}/add`, request)
}

export function updateMouldingReport(
  id: number,
  request: MouldingReportSaveRequest,
): Promise<MouldingReportView> {
  return apiPut<MouldingReportView>(`${BASE}/${id}/update`, request)
}

export function deleteMouldingReport(id: number): Promise<void> {
  return apiDelete<void>(`${BASE}/${id}/delete`)
}

export function downloadMouldingReport(id: number): Promise<void> {
  return apiDownload(`${BASE}/${id}/download`, 'MouldingReport.xls')
}
