export type MouldingShift = 'Day' | 'Night'

export type MouldingSlotKey = '1st' | '2nd' | '3rd' | '4th' | '5th' | '6th'

export type MouldingQtyRowKey = 'nos' | 'suspense' | 'reject'

export type MouldingSlotQty = Record<MouldingSlotKey, string>

export interface MouldingReportListItem {
  id: number
  machineCode: string
  machineType: string | null
  machineDescription: string | null
  reportDate: string
  shift: MouldingShift
  createdAt: string
}

export interface MouldingReportSearchFilters {
  machineCode: string
  machineType: string
  shift: MouldingShift | ''
  reportDate: string
  createdAt: string
}

export type MouldingReportSortBy =
  | 'id'
  | 'machineCode'
  | 'machineType'
  | 'machineDescription'
  | 'reportDate'
  | 'shift'
  | 'createdAt'

export type MouldingReportSortDirection = 'ASC' | 'DESC'

export interface MouldingReportListQuery {
  machineCode?: string
  machineType?: string
  shift?: MouldingShift
  reportDate?: string
  createdAt?: string
  page?: number
  size?: number
  sortBy?: MouldingReportSortBy
  sortDirection?: MouldingReportSortDirection
}

export interface MouldingReportListResponse {
  reports: MouldingReportListItem[]
  currentPage: number
  pageSize: number
  totalElements: number
  totalPages: number
  first: boolean
  last: boolean
}

export interface MouldingReportEntryView {
  id: number
  serialNo: number
  moulderName: string
  mouldName: string
  nos: number[]
  suspense: number[]
  reject: number[]
  qcSign: string | null
  remarks: string | null
}

export interface MouldingReportView {
  id: number
  machineId: number | null
  machineCode: string
  machineType: string | null
  machineDescription: string | null
  reportDate: string
  shift: MouldingShift
  foremen: string[]
  eics: string[]
  entries: MouldingReportEntryView[]
  createdAt: string
  updatedAt: string
}

export interface MouldingReportEntryRequest {
  moulderName: string
  mouldName: string
  nos: number[]
  suspense: number[]
  reject: number[]
  qcSign: string | null
  remarks: string | null
}

export interface MouldingReportSaveRequest {
  machineId?: number | null
  machineCode: string
  machineType: string | null
  machineDescription: string | null
  reportDate: string
  shift: MouldingShift
  foremen: string[]
  eics: string[]
  entries: MouldingReportEntryRequest[]
}

export interface MouldingNamedPerson {
  id: string
  name: string
}

export interface MouldingReportHeaderForm {
  date: string
  shift: MouldingShift | ''
  machineCode: string
  machineType: string
  machineDescription: string
  foremen: MouldingNamedPerson[]
  eics: MouldingNamedPerson[]
}

export interface MouldingReportMoulderSection {
  id: string
  moulderName: string
  mouldName: string
  nos: MouldingSlotQty
  suspense: MouldingSlotQty
  reject: MouldingSlotQty
  qcSign: string
  remarks: string
}

export interface MouldingReportCreateForm {
  header: MouldingReportHeaderForm
  sections: MouldingReportMoulderSection[]
}
