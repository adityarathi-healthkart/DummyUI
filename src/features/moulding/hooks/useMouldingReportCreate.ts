import { useCallback, useEffect, useState } from 'react'
import {
  addMouldingReport,
  apiErrorMessage,
  updateMouldingReport,
  viewMouldingReport,
} from '@/api'
import type {
  MouldingQtyRowKey,
  MouldingReportCreateForm,
  MouldingReportHeaderForm,
  MouldingSlotKey,
} from '@/features/moulding/types/mouldingReport.types'
import {
  createEmptyMouldingReportForm,
  createMoulderSection,
  createNamedPerson,
  formToSaveRequest,
  viewToForm,
} from '@/features/moulding/utils/mouldingReportForm'

interface UseMouldingReportCreateReturn {
  form: MouldingReportCreateForm
  loading: boolean
  saving: boolean
  error: string | null
  successMessage: string | null
  setHeaderField: <K extends keyof MouldingReportHeaderForm>(
    field: K,
    value: MouldingReportHeaderForm[K],
  ) => void
  setPersonName: (
    group: 'foremen' | 'eics',
    personId: string,
    name: string,
  ) => void
  addPerson: (group: 'foremen' | 'eics') => void
  removePerson: (group: 'foremen' | 'eics', personId: string) => void
  setSectionField: (
    sectionId: string,
    field: 'moulderName' | 'mouldName' | 'qcSign' | 'remarks',
    value: string,
  ) => void
  setSlotQty: (
    sectionId: string,
    row: MouldingQtyRowKey,
    slot: MouldingSlotKey,
    value: string,
  ) => void
  addSection: () => void
  removeSection: (sectionId: string) => void
  generateReport: () => Promise<number | null>
}

function validateForm(form: MouldingReportCreateForm): string | null {
  if (!form.header.date) {
    return 'Date is required.'
  }
  if (!form.header.shift) {
    return 'Shift is required.'
  }
  if (!form.header.machineCode.trim()) {
    return 'Machine code is required.'
  }
  if (form.sections.length === 0) {
    return 'Add at least one moulder section.'
  }
  const incomplete = form.sections.find(
    (section) => !section.moulderName.trim() || !section.mouldName.trim(),
  )
  if (incomplete) {
    return 'Each section needs a moulder name and mould name.'
  }
  return null
}

export function useMouldingReportCreate(
  reportId?: number,
): UseMouldingReportCreateReturn {
  const [form, setForm] = useState<MouldingReportCreateForm>(
    createEmptyMouldingReportForm,
  )
  const [loading, setLoading] = useState(reportId != null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  useEffect(() => {
    if (reportId == null) {
      return
    }
    let cancelled = false
    void viewMouldingReport(reportId)
      .then((view) => {
        if (!cancelled) {
          setForm(viewToForm(view))
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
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
  }, [reportId])

  const setHeaderField = useCallback(
    <K extends keyof MouldingReportHeaderForm>(
      field: K,
      value: MouldingReportHeaderForm[K],
    ) => {
      setForm((prev) => ({
        ...prev,
        header: { ...prev.header, [field]: value },
      }))
      setError(null)
      setSuccessMessage(null)
    },
    [],
  )

  const setPersonName = useCallback(
    (group: 'foremen' | 'eics', personId: string, name: string) => {
      setForm((prev) => ({
        ...prev,
        header: {
          ...prev.header,
          [group]: prev.header[group].map((person) =>
            person.id === personId ? { ...person, name } : person,
          ),
        },
      }))
      setError(null)
      setSuccessMessage(null)
    },
    [],
  )

  const addPerson = useCallback((group: 'foremen' | 'eics') => {
    setForm((prev) => ({
      ...prev,
      header: {
        ...prev.header,
        [group]: [
          ...prev.header[group],
          createNamedPerson(`${group}-${Date.now()}`),
        ],
      },
    }))
    setError(null)
    setSuccessMessage(null)
  }, [])

  const removePerson = useCallback(
    (group: 'foremen' | 'eics', personId: string) => {
      setForm((prev) => {
        if (prev.header[group].length <= 1) {
          return prev
        }
        return {
          ...prev,
          header: {
            ...prev.header,
            [group]: prev.header[group].filter((person) => person.id !== personId),
          },
        }
      })
      setError(null)
      setSuccessMessage(null)
    },
    [],
  )

  const setSectionField = useCallback(
    (
      sectionId: string,
      field: 'moulderName' | 'mouldName' | 'qcSign' | 'remarks',
      value: string,
    ) => {
      setForm((prev) => ({
        ...prev,
        sections: prev.sections.map((section) =>
          section.id === sectionId ? { ...section, [field]: value } : section,
        ),
      }))
      setError(null)
      setSuccessMessage(null)
    },
    [],
  )

  const setSlotQty = useCallback(
    (
      sectionId: string,
      row: MouldingQtyRowKey,
      slot: MouldingSlotKey,
      value: string,
    ) => {
      setForm((prev) => ({
        ...prev,
        sections: prev.sections.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                [row]: { ...section[row], [slot]: value },
              }
            : section,
        ),
      }))
      setError(null)
      setSuccessMessage(null)
    },
    [],
  )

  const addSection = useCallback(() => {
    setForm((prev) => ({
      ...prev,
      sections: [
        ...prev.sections,
        createMoulderSection(`section-${Date.now()}`),
      ],
    }))
    setError(null)
    setSuccessMessage(null)
  }, [])

  const removeSection = useCallback((sectionId: string) => {
    setForm((prev) => {
      if (prev.sections.length <= 1) {
        return prev
      }
      return {
        ...prev,
        sections: prev.sections.filter((section) => section.id !== sectionId),
      }
    })
    setError(null)
    setSuccessMessage(null)
  }, [])

  const generateReport = useCallback(async (): Promise<number | null> => {
    const validationError = validateForm(form)
    if (validationError) {
      setSuccessMessage(null)
      setError(validationError)
      return null
    }
    setSaving(true)
    setError(null)
    setSuccessMessage(null)
    try {
      const request = formToSaveRequest(form)
      const view =
        reportId == null
          ? await addMouldingReport(request)
          : await updateMouldingReport(reportId, request)
      setForm(viewToForm(view))
      setSuccessMessage(
        reportId == null ? 'Moulding report saved.' : 'Moulding report updated.',
      )
      return view.id
    } catch (err) {
      setError(apiErrorMessage(err, 'Could not save moulding report.'))
      return null
    } finally {
      setSaving(false)
    }
  }, [form, reportId])

  return {
    form,
    loading,
    saving,
    error,
    successMessage,
    setHeaderField,
    setPersonName,
    addPerson,
    removePerson,
    setSectionField,
    setSlotQty,
    addSection,
    removeSection,
    generateReport,
  }
}
