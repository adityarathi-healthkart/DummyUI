import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@/components/mui'
import type {
  MouldingQtyRowKey,
  MouldingReportMoulderSection as MoulderSection,
  MouldingSlotKey,
} from '@/features/moulding/types/mouldingReport.types'
import {
  MOULDING_QTY_ROWS,
  MOULDING_SLOT_KEYS,
  sectionRowTotal,
} from '@/features/moulding/utils/mouldingReportForm'
import MouldingFieldLabel from './MouldingFieldLabel'

interface MouldingReportMoulderSectionProps {
  index: number
  section: MoulderSection
  canRemove: boolean
  onSectionFieldChange: (
    sectionId: string,
    field: 'moulderName' | 'mouldName' | 'qcSign' | 'remarks',
    value: string,
  ) => void
  onSlotQtyChange: (
    sectionId: string,
    row: MouldingQtyRowKey,
    slot: MouldingSlotKey,
    value: string,
  ) => void
  onRemove: (sectionId: string) => void
}

export default function MouldingReportMoulderSection({
  index,
  section,
  canRemove,
  onSectionFieldChange,
  onSlotQtyChange,
  onRemove,
}: MouldingReportMoulderSectionProps) {
  return (
    <Paper className="w-full self-stretch p-4">
      <Box className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <Typography variant="h5">
          {index}. {section.moulderName.trim() || 'Moulder name'} ·{' '}
          {section.mouldName.trim() || 'Mould name'}
        </Typography>
        {canRemove ? (
          <Button
            size="small"
            color="error"
            onClick={() => onRemove(section.id)}
          >
            Remove section
          </Button>
        ) : null}
      </Box>

      <Box className="mb-3 flex w-full flex-wrap items-center gap-3">
        <Box className="flex items-center gap-2">
          <MouldingFieldLabel htmlFor={`moulding-create-moulder-name-${section.id}`}>
            Moulder name
          </MouldingFieldLabel>
          <TextField
            id={`moulding-create-moulder-name-${section.id}`}
            size="small"
            value={section.moulderName}
            onChange={(event) =>
              onSectionFieldChange(section.id, 'moulderName', event.target.value)
            }
          />
        </Box>
        <Box className="flex items-center gap-2">
          <MouldingFieldLabel htmlFor={`moulding-create-mould-name-${section.id}`}>
            Mould name
          </MouldingFieldLabel>
          <TextField
            id={`moulding-create-mould-name-${section.id}`}
            size="small"
            value={section.mouldName}
            onChange={(event) =>
              onSectionFieldChange(section.id, 'mouldName', event.target.value)
            }
          />
        </Box>
        <Box className="ml-auto flex items-center gap-2">
          <MouldingFieldLabel htmlFor={`moulding-create-qc-sign-${section.id}`}>
            QC sign
          </MouldingFieldLabel>
          <TextField
            id={`moulding-create-qc-sign-${section.id}`}
            size="small"
            value={section.qcSign}
            onChange={(event) =>
              onSectionFieldChange(section.id, 'qcSign', event.target.value)
            }
          />
        </Box>
      </Box>

      <TableContainer className="w-full overflow-x-auto">
        <Table size="small" className="min-w-[720px]">
          <TableHead>
            <TableRow>
              <TableCell />
              {MOULDING_SLOT_KEYS.map((slot) => (
                <TableCell key={slot}>{slot}</TableCell>
              ))}
              <TableCell>Total</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {MOULDING_QTY_ROWS.map((row) => (
              <TableRow key={row.key}>
                <TableCell>{row.label}</TableCell>
                {MOULDING_SLOT_KEYS.map((slot) => (
                  <TableCell key={slot}>
                    <TextField
                      size="small"
                      type="number"
                      className="w-16"
                      value={section[row.key][slot]}
                      onChange={(event) =>
                        onSlotQtyChange(
                          section.id,
                          row.key,
                          slot,
                          event.target.value,
                        )
                      }
                      slotProps={{ htmlInput: { min: 0 } }}
                    />
                  </TableCell>
                ))}
                <TableCell>{sectionRowTotal(section, row.key)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box className="mt-3 flex flex-wrap items-center gap-3">
        <Box className="flex min-w-60 flex-1 items-center gap-2">
          <MouldingFieldLabel htmlFor={`moulding-create-remarks-${section.id}`}>
            Remarks
          </MouldingFieldLabel>
          <TextField
            id={`moulding-create-remarks-${section.id}`}
            size="small"
            value={section.remarks}
            onChange={(event) =>
              onSectionFieldChange(section.id, 'remarks', event.target.value)
            }
            className="min-w-60 flex-1"
          />
        </Box>
      </Box>
    </Paper>
  )
}
