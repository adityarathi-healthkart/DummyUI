import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import {
  Box,
  FormControl,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@/components/mui'
import CustomDatePicker from '@/app/dashboard/components/CustomDatePicker'
import MouldingFieldLabel from './MouldingFieldLabel'
import MouldingReportPersonFields from './MouldingReportPersonFields'
import type {
  MouldingReportHeaderForm as HeaderForm,
  MouldingShift,
} from '@/features/moulding/types/mouldingReport.types'

interface MouldingReportHeaderFormProps {
  header: HeaderForm
  onHeaderChange: <K extends keyof HeaderForm>(field: K, value: HeaderForm[K]) => void
  onPersonNameChange: (
    group: 'foremen' | 'eics',
    personId: string,
    name: string,
  ) => void
  onAddPerson: (group: 'foremen' | 'eics') => void
  onRemovePerson: (group: 'foremen' | 'eics', personId: string) => void
}

function toPickerValue(value: string): Dayjs | null {
  return value ? dayjs(value) : null
}

function fromPickerValue(value: Dayjs | null): string {
  return value ? value.format('YYYY-MM-DD') : ''
}

export default function MouldingReportHeaderForm({
  header,
  onHeaderChange,
  onPersonNameChange,
  onAddPerson,
  onRemovePerson,
}: MouldingReportHeaderFormProps) {
  return (
    <Paper className="w-full self-stretch p-4">
      <Typography variant="h5" className="mb-3">
        {header.machineCode.trim() || 'Machine'} Moulding Report
      </Typography>
      <Box className="flex flex-col gap-3 mt-3">
        <Box className="flex flex-wrap items-center gap-3">
          <Box className="flex items-center gap-2">
            <MouldingFieldLabel>Date</MouldingFieldLabel>
            <CustomDatePicker
              value={toPickerValue(header.date)}
              onChange={(value) => onHeaderChange('date', fromPickerValue(value))}
              emptyLabel="Select date"
            />
          </Box>
          <Box className="flex items-center gap-2">
            <MouldingFieldLabel htmlFor="moulding-create-shift">Shift</MouldingFieldLabel>
            <FormControl size="small" className="w-40 min-w-40">
              <Select
                id="moulding-create-shift"
                displayEmpty
                className="w-full"
                value={header.shift}
                onChange={(event) =>
                  onHeaderChange('shift', event.target.value as MouldingShift | '')
                }
              >
                <MenuItem value="">Select shift</MenuItem>
                <MenuItem value="Day">Day</MenuItem>
                <MenuItem value="Night">Night</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box className="flex items-center gap-2">
            <MouldingFieldLabel htmlFor="moulding-create-machine-code">
              Machine Code
            </MouldingFieldLabel>
            <TextField
              id="moulding-create-machine-code"
              size="small"
              value={header.machineCode}
              onChange={(event) => onHeaderChange('machineCode', event.target.value)}
            />
          </Box>
          <Box className="flex items-center gap-2">
            <MouldingFieldLabel htmlFor="moulding-create-machine-type">
              Machine Type
            </MouldingFieldLabel>
            <TextField
              id="moulding-create-machine-type"
              size="small"
              value={header.machineType}
              onChange={(event) => onHeaderChange('machineType', event.target.value)}
            />
          </Box>
          <Box className="flex items-center gap-2">
            <MouldingFieldLabel htmlFor="moulding-create-machine-description">
              Machine Description
            </MouldingFieldLabel>
            <TextField
              id="moulding-create-machine-description"
              size="small"
              value={header.machineDescription}
              onChange={(event) =>
                onHeaderChange('machineDescription', event.target.value)
              }
            />
          </Box>
        </Box>
        <Box className="flex flex-col gap-4 md:flex-row">
          <MouldingReportPersonFields
            group="foremen"
            label="Foreman"
            people={header.foremen}
            onPersonNameChange={onPersonNameChange}
            onAddPerson={onAddPerson}
            onRemovePerson={onRemovePerson}
          />
          <MouldingReportPersonFields
            group="eics"
            label="EIC"
            people={header.eics}
            onPersonNameChange={onPersonNameChange}
            onAddPerson={onAddPerson}
            onRemovePerson={onRemovePerson}
          />
        </Box>
      </Box>
    </Paper>
  )
}
