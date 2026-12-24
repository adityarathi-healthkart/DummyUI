import type {
  MouldingNamedPerson,
  MouldingQtyRowKey,
  MouldingReportCreateForm,
  MouldingReportMoulderSection,
  MouldingReportSaveRequest,
  MouldingReportView,
  MouldingSlotKey,
  MouldingSlotQty,
} from '@/features/moulding/types/mouldingReport.types'

export const MOULDING_SLOT_KEYS: MouldingSlotKey[] = [
  '1st',
  '2nd',
  '3rd',
  '4th',
  '5th',
  '6th',
]

export const MOULDING_QTY_ROWS: Array<{ key: MouldingQtyRowKey; label: string }> = [
  { key: 'nos', label: 'Nos' },
  { key: 'suspense', label: 'Suspense' },
  { key: 'reject', label: 'Reject' },
]

export function emptySlotQty(): MouldingSlotQty {
  return {
    '1st': '',
    '2nd': '',
    '3rd': '',
    '4th': '',
    '5th': '',
    '6th': '',
  }
}

export function createNamedPerson(id: string): MouldingNamedPerson {
  return { id, name: '' }
}

export function createMoulderSection(id: string): MouldingReportMoulderSection {
  return {
    id,
    moulderName: '',
    mouldName: '',
    nos: emptySlotQty(),
    suspense: emptySlotQty(),
    reject: emptySlotQty(),
    qcSign: '',
    remarks: '',
  }
}

export function createEmptyMouldingReportForm(): MouldingReportCreateForm {
  return {
    header: {
      date: '',
      shift: '',
      machineCode: '',
      machineType: '',
      machineDescription: '',
      foremen: [createNamedPerson('foreman-1')],
      eics: [createNamedPerson('eic-1')],
    },
    sections: [createMoulderSection('section-1')],
  }
}

export function toQty(value: string): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

export function slotTotal(qty: MouldingSlotQty): number {
  return MOULDING_SLOT_KEYS.reduce((sum, slot) => sum + toQty(qty[slot]), 0)
}

export function sectionRowTotal(
  section: MouldingReportMoulderSection,
  row: MouldingQtyRowKey,
): number {
  return slotTotal(section[row])
}

export function finalRowTotal(
  sections: MouldingReportMoulderSection[],
  row: MouldingQtyRowKey,
): number {
  return sections.reduce((sum, section) => sum + sectionRowTotal(section, row), 0)
}

function qtyList(qty: MouldingSlotQty): number[] {
  return MOULDING_SLOT_KEYS.map((slot) => toQty(qty[slot]))
}

function slotQtyFromList(values: number[] | undefined): MouldingSlotQty {
  const qty = emptySlotQty()
  MOULDING_SLOT_KEYS.forEach((slot, index) => {
    const value = values?.[index]
    qty[slot] = value == null ? '' : String(value)
  })
  return qty
}

function namedPeople(names: string[], prefix: string): MouldingNamedPerson[] {
  if (names.length === 0) {
    return [createNamedPerson(`${prefix}-1`)]
  }
  return names.map((name, index) => ({
    id: `${prefix}-${index + 1}`,
    name,
  }))
}

function blankToNull(value: string): string | null {
  const trimmed = value.trim()
  return trimmed ? trimmed : null
}

export function formToSaveRequest(
  form: MouldingReportCreateForm,
): MouldingReportSaveRequest {
  return {
    machineCode: form.header.machineCode.trim(),
    machineType: blankToNull(form.header.machineType),
    machineDescription: blankToNull(form.header.machineDescription),
    reportDate: form.header.date,
    shift: form.header.shift as MouldingReportSaveRequest['shift'],
    foremen: form.header.foremen.map((person) => person.name.trim()).filter(Boolean),
    eics: form.header.eics.map((person) => person.name.trim()).filter(Boolean),
    entries: form.sections.map((section) => ({
      moulderName: section.moulderName.trim(),
      mouldName: section.mouldName.trim(),
      nos: qtyList(section.nos),
      suspense: qtyList(section.suspense),
      reject: qtyList(section.reject),
      qcSign: blankToNull(section.qcSign),
      remarks: blankToNull(section.remarks),
    })),
  }
}

export function viewToForm(view: MouldingReportView): MouldingReportCreateForm {
  return {
    header: {
      date: view.reportDate,
      shift: view.shift,
      machineCode: view.machineCode,
      machineType: view.machineType ?? '',
      machineDescription: view.machineDescription ?? '',
      foremen: namedPeople(view.foremen, 'foreman'),
      eics: namedPeople(view.eics, 'eic'),
    },
    sections:
      view.entries.length === 0
        ? [createMoulderSection('section-1')]
        : view.entries.map((entry) => ({
            id: `section-${entry.id}`,
            moulderName: entry.moulderName,
            mouldName: entry.mouldName,
            nos: slotQtyFromList(entry.nos),
            suspense: slotQtyFromList(entry.suspense),
            reject: slotQtyFromList(entry.reject),
            qcSign: entry.qcSign ?? '',
            remarks: entry.remarks ?? '',
          })),
  }
}
