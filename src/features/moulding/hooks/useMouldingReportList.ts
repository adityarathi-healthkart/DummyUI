import { useCallback, useEffect, useState } from 'react'
import {
  apiErrorMessage,
  deleteMouldingReport,
  downloadMouldingReport,
  listMouldingReports,
} from '@/api'
import type {
  MouldingReportListItem,
  MouldingReportSearchFilters,
} from '@/features/moulding/types/mouldingReport.types'

const EMPTY_FILTERS: MouldingReportSearchFilters = {
  machineCode: '',
  machineType: '',
  shift: '',
  reportDate: '',
  createdAt: '',
}

const DEFAULT_PAGE = 1
const DEFAULT_PAGE_SIZE = 10

interface UseMouldingReportListReturn {
  filters: MouldingReportSearchFilters
  rows: MouldingReportListItem[]
  loading: boolean
  error: string | null
  actionError: string | null
  page: number
  pageSize: number
  total: number
  totalPages: number
  setFilter: <K extends keyof MouldingReportSearchFilters>(
    field: K,
    value: MouldingReportSearchFilters[K],
  ) => void
  search: () => void
  setPage: (page: number) => void
  setPageSize: (size: number) => void
  download: (id: number) => Promise<void>
  remove: (id: number) => Promise<void>
}

export function useMouldingReportList(): UseMouldingReportListReturn {
  const [filters, setFilters] = useState<MouldingReportSearchFilters>(EMPTY_FILTERS)
  const [appliedFilters, setAppliedFilters] =
    useState<MouldingReportSearchFilters>(EMPTY_FILTERS)
  const [rows, setRows] = useState<MouldingReportListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [actionError, setActionError] = useState<string | null>(null)
  const [page, setPage] = useState(DEFAULT_PAGE)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [total, setTotal] = useState(0)
  const [totalPages, setTotalPages] = useState(0)

  const applyList = useCallback(
    (
      data: {
        reports: MouldingReportListItem[]
        totalElements: number
        totalPages: number
      },
      nextPage: number,
    ) => {
      setRows(data.reports)
      setTotal(data.totalElements)
      setTotalPages(data.totalPages)
      setError(null)
      if (data.reports.length === 0 && nextPage > 1 && data.totalElements > 0) {
        setPage(nextPage - 1)
      }
    },
    [],
  )

  const load = useCallback(
    async (query: MouldingReportSearchFilters, nextPage: number, nextSize: number) => {
      try {
        const data = await listMouldingReports({
          machineCode: query.machineCode,
          machineType: query.machineType,
          shift: query.shift || undefined,
          reportDate: query.reportDate || undefined,
          createdAt: query.createdAt || undefined,
          page: nextPage,
          size: nextSize,
          sortBy: 'reportDate',
          sortDirection: 'DESC',
        })
        applyList(data, nextPage)
      } catch (err) {
        setRows([])
        setTotal(0)
        setTotalPages(0)
        setError(apiErrorMessage(err, 'Could not load moulding reports.'))
      } finally {
        setLoading(false)
      }
    },
    [applyList],
  )

  useEffect(() => {
    let cancelled = false
    void listMouldingReports({
      machineCode: appliedFilters.machineCode,
      machineType: appliedFilters.machineType,
      shift: appliedFilters.shift || undefined,
      reportDate: appliedFilters.reportDate || undefined,
      createdAt: appliedFilters.createdAt || undefined,
      page,
      size: pageSize,
      sortBy: 'reportDate',
      sortDirection: 'DESC',
    })
      .then((data) => {
        if (!cancelled) {
          applyList(data, page)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setRows([])
          setTotal(0)
          setTotalPages(0)
          setError(apiErrorMessage(err, 'Could not load moulding reports.'))
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })
    return () => {
      cancelled = true
    }
  }, [appliedFilters, applyList, page, pageSize])

  const setFilter = useCallback(
    <K extends keyof MouldingReportSearchFilters>(
      field: K,
      value: MouldingReportSearchFilters[K],
    ) => {
      setFilters((prev) => ({ ...prev, [field]: value }))
    },
    [],
  )

  const search = useCallback(() => {
    setLoading(true)
    setError(null)
    setAppliedFilters({ ...filters })
    setPage(DEFAULT_PAGE)
  }, [filters])

  const changePage = useCallback((nextPage: number) => {
    setLoading(true)
    setError(null)
    setPage(nextPage)
  }, [])

  const changePageSize = useCallback((size: number) => {
    setLoading(true)
    setError(null)
    setPageSize(size)
    setPage(DEFAULT_PAGE)
  }, [])

  const download = useCallback(async (id: number) => {
    setActionError(null)
    try {
      await downloadMouldingReport(id)
    } catch (err) {
      setActionError(apiErrorMessage(err, 'Could not download moulding report.'))
    }
  }, [])

  const remove = useCallback(
    async (id: number) => {
      setActionError(null)
      try {
        await deleteMouldingReport(id)
        setLoading(true)
        await load(appliedFilters, page, pageSize)
      } catch (err) {
        setActionError(apiErrorMessage(err, 'Could not delete moulding report.'))
      }
    },
    [appliedFilters, load, page, pageSize],
  )

  return {
    filters,
    rows,
    loading,
    error,
    actionError,
    page,
    pageSize,
    total,
    totalPages,
    setFilter,
    search,
    setPage: changePage,
    setPageSize: changePageSize,
    download,
    remove,
  }
}
