import type { FormEvent } from 'react'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import {
  Alert,
  Box,
  Button,
  FormControl,
  MenuItem,
  Paper,
  Select,
  TextField,
  Typography,
} from '@/components/mui'
import CustomDatePicker from '@/app/dashboard/components/CustomDatePicker'
import type {
  MouldingReportSearchFilters,
  MouldingShift,
} from '@/features/moulding/types/mouldingReport.types'

interface MouldingReportSearchFormProps {
  filters: MouldingReportSearchFilters
  loading: boolean
  validationError: string | null
  onFilterChange: <K extends keyof MouldingReportSearchFilters>(
    field: K,
    value: MouldingReportSearchFilters[K],
  ) => void
  onSearch: () => void
}

function toPickerValue(value: string): Dayjs | null {
  return value ? dayjs(value) : null
}

function fromPickerValue(value: Dayjs | null): string {
  return value ? value.format('YYYY-MM-DD') : ''
}

function SearchFieldLabel({
  htmlFor,
  children,
}: {
  htmlFor?: string
  children: string
}) {
  return (
    <Typography
      component="label"
      htmlFor={htmlFor}
      className="shrink-0 whitespace-nowrap text-xs font-bold"
    >
      {children}
    </Typography>
  )
}

export default function MouldingReportSearchForm({
  filters,
  loading,
  validationError,
  onFilterChange,
  onSearch,
}: MouldingReportSearchFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSearch()
  }

  return (
    <Paper className="w-full self-stretch p-4">
      <Typography variant="h5" className="mb-6">
        Search Moulding Report List
      </Typography>

      {validationError ? (
        <Alert severity="error" className="mb-3">
          {validationError}
        </Alert>
      ) : null}

      <Box
        component="form"
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 mt-3"
      >
        <Box className="flex flex-wrap items-center gap-3">
          <Box className="flex items-center gap-2">
            <SearchFieldLabel htmlFor="moulding-search-machine-code">
              Machine Code
            </SearchFieldLabel>
            <TextField
              id="moulding-search-machine-code"
              size="small"
              value={filters.machineCode}
              onChange={(event) => onFilterChange('machineCode', event.target.value)}
            />
          </Box>
          <Box className="flex items-center gap-2">
            <SearchFieldLabel htmlFor="moulding-search-machine-type">
              Machine Type
            </SearchFieldLabel>
            <TextField
              id="moulding-search-machine-type"
              size="small"
              value={filters.machineType}
              onChange={(event) => onFilterChange('machineType', event.target.value)}
            />
          </Box>
          <Box className="flex items-center gap-2">
            <SearchFieldLabel htmlFor="moulding-search-shift">Shift</SearchFieldLabel>
            <FormControl size="small" className="min-w-40">
              <Select
                id="moulding-search-shift"
                displayEmpty
                value={filters.shift}
                onChange={(event) =>
                  onFilterChange('shift', event.target.value as MouldingShift | '')
                }
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="Day">Day</MenuItem>
                <MenuItem value="Night">Night</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box className="flex items-center gap-2">
            <SearchFieldLabel>Report Date</SearchFieldLabel>
            <CustomDatePicker
              value={toPickerValue(filters.reportDate)}
              onChange={(value) =>
                onFilterChange('reportDate', fromPickerValue(value))
              }
              emptyLabel="Select date"
            />
          </Box>
          <Box className="flex items-center gap-2">
            <SearchFieldLabel>Created Date</SearchFieldLabel>
            <CustomDatePicker
              value={toPickerValue(filters.createdAt)}
              onChange={(value) => onFilterChange('createdAt', fromPickerValue(value))}
              emptyLabel="Select date"
            />
          </Box>
        </Box>
        <Box className="flex justify-center">
          <Button type="submit" variant="contained" disabled={loading}>
            Search
          </Button>
        </Box>
      </Box>
    </Paper>
  )
}
