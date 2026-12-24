import { useCallback, useEffect, useState } from 'react'
import {
  apiErrorMessage,
  downloadMouldingReport,
  viewMouldingReport,
} from '@/api'
import type { MouldingReportView } from '@/features/moulding/types/mouldingReport.types'

interface UseMouldingReportViewReturn {
  report: MouldingReportView | null
  loading: boolean
  error: string | null
  downloadError: string | null
  download: () => Promise<void>
}

export function useMouldingReportView(id: number): UseMouldingReportViewReturn {
  const [report, setReport] = useState<MouldingReportView | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [downloadError, setDownloadError] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    void viewMouldingReport(id)
      .then((view) => {
        if (!cancelled) {
          setReport(view)
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setReport(null)
          setError(apiErrorMessage(err, 'Could not load moulding report.'))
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
  }, [id])

  const download = useCallback(async () => {
    setDownloadError(null)
    try {
      await downloadMouldingReport(id)
    } catch (err) {
      setDownloadError(apiErrorMessage(err, 'Could not download moulding report.'))
    }
  }, [id])

  return { report, loading, error, downloadError, download }
}
