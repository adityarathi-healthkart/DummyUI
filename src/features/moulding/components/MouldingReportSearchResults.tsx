import {
  Alert,
  Box,
  CircularProgress,
  DeleteRounded,
  DownloadRounded,
  EditRounded,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  VisibilityRounded,
} from '@/components/mui'
import { formatDate, formatDateTime } from '@/lib'
import type { MouldingReportListItem } from '@/features/moulding/types/mouldingReport.types'

interface MouldingReportSearchResultsProps {
  rows: MouldingReportListItem[]
  loading: boolean
  error: string | null
  onView: (id: number) => void
  onEdit: (id: number) => void
  onDownload: (id: number) => void
  onDelete: (id: number) => void
}

export default function MouldingReportSearchResults({
  rows,
  loading,
  error,
  onView,
  onEdit,
  onDownload,
  onDelete,
}: MouldingReportSearchResultsProps) {
  if (loading) {
    return (
      <Box className="flex w-full justify-center p-8">
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Alert severity="error" className="w-full">
        {error}
      </Alert>
    )
  }

  if (rows.length === 0) {
    return (
      <Alert severity="info" className="w-full self-stretch">
        No moulding reports found matching your search criteria.
      </Alert>
    )
  }

  return (
    <TableContainer component={Paper} className="w-full overflow-x-auto">
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Machine Type</TableCell>
            <TableCell>Machine Description</TableCell>
            <TableCell>Report Date</TableCell>
            <TableCell>Shift</TableCell>
            <TableCell>Created At</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} hover>
              <TableCell>{row.id}</TableCell>
              <TableCell>{row.machineType || '—'}</TableCell>
              <TableCell>{row.machineDescription || '—'}</TableCell>
              <TableCell>{formatDate(row.reportDate)}</TableCell>
              <TableCell>{row.shift}</TableCell>
              <TableCell>{row.createdAt ? formatDateTime(row.createdAt) : '—'}</TableCell>
              <TableCell>
                <Box className="flex flex-nowrap items-center gap-0.5">
                  <Tooltip title="View">
                    <IconButton
                      size="small"
                      aria-label="View"
                      onClick={() => onView(row.id)}
                    >
                      <VisibilityRounded fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Edit">
                    <IconButton
                      size="small"
                      aria-label="Edit"
                      onClick={() => onEdit(row.id)}
                    >
                      <EditRounded fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Download">
                    <IconButton
                      size="small"
                      aria-label="Download"
                      onClick={() => onDownload(row.id)}
                    >
                      <DownloadRounded fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      color="error"
                      aria-label="Delete"
                      onClick={() => onDelete(row.id)}
                    >
                      <DeleteRounded fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
