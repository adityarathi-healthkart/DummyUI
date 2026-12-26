import { useNavigate, useParams } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@/components/mui'
import { formatDate } from '@/lib'
import { useMouldingReportView } from '@/features/moulding/hooks/useMouldingReportView'
import { MOULDING_QTY_ROWS, MOULDING_SLOT_KEYS } from '@/features/moulding/utils/mouldingReportForm'

const BOLD_LABEL_STYLE = { fontWeight: 700 } as const

function qtyTotal(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0)
}

export default function MouldingReportViewPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const reportId = Number(id)
  const { report, loading, error, downloadError, download } =
    useMouldingReportView(reportId)

  if (!Number.isFinite(reportId)) {
    return <Alert severity="error">Moulding report id is invalid.</Alert>
  }

  if (loading) {
    return (
      <Box className="flex w-full justify-center p-8">
        <CircularProgress />
      </Box>
    )
  }

  if (error || !report) {
    return (
      <Box className="flex w-full flex-col gap-3">
        <Alert severity="error">{error ?? 'Moulding report not found.'}</Alert>
        <Button variant="outlined" onClick={() => navigate('/moulding')}>
          Back to Moulding Report List
        </Button>
      </Box>
    )
  }

  return (
    <Box className="flex w-full min-w-0 max-w-[1700px] flex-col gap-4 self-stretch">
      <Box className="flex flex-wrap items-center justify-between gap-2">
        <Typography variant="h4" component="h2">
          {report.machineCode} Moulding Report
        </Typography>
        <Box className="flex flex-wrap gap-2">
          <Button
            variant="outlined"
            size="small"
            onClick={() => navigate('/moulding')}
          >
            Back to Moulding Report List
          </Button>
          <Button
            variant="outlined"
            size="small"
            onClick={() => navigate(`/moulding/${report.id}/edit`)}
          >
            Edit
          </Button>
          <Button
            variant="contained"
            size="small"
            onClick={() => {
              void download()
            }}
          >
            Download
          </Button>
        </Box>
      </Box>

      {downloadError ? <Alert severity="error">{downloadError}</Alert> : null}

      <TableContainer component={Paper} className="w-full overflow-x-auto">
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell style={BOLD_LABEL_STYLE}>Date</TableCell>
              <TableCell style={BOLD_LABEL_STYLE}>Shift</TableCell>
              <TableCell style={BOLD_LABEL_STYLE}>Machine type</TableCell>
              <TableCell style={BOLD_LABEL_STYLE}>Machine description</TableCell>
              <TableCell style={BOLD_LABEL_STYLE}>Foreman</TableCell>
              <TableCell style={BOLD_LABEL_STYLE}>EIC</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            <TableRow>
              <TableCell>{formatDate(report.reportDate)}</TableCell>
              <TableCell>{report.shift}</TableCell>
              <TableCell>{report.machineType || '—'}</TableCell>
              <TableCell>{report.machineDescription || '—'}</TableCell>
              <TableCell>{report.foremen.join(', ') || '—'}</TableCell>
              <TableCell>{report.eics.join(', ') || '—'}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      {report.entries.map((entry) => (
        <Paper key={entry.id} className="w-full self-stretch p-4">
          <Typography variant="h5" className="mb-3">
            {entry.serialNo}. {entry.moulderName} · {entry.mouldName}
          </Typography>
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
                    {(entry[row.key] ?? []).map((value, index) => (
                      <TableCell key={`${entry.id}-${row.key}-${MOULDING_SLOT_KEYS[index]}`}>
                        {value}
                      </TableCell>
                    ))}
                    <TableCell>{qtyTotal(entry[row.key] ?? [])}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Box className="mt-3 flex w-full flex-wrap items-center justify-between gap-12">
            <Typography variant="body2">
              <Typography
                component="span"
                variant="body2"
                style={BOLD_LABEL_STYLE}
              >
                QC sign:
              </Typography>{' '}
              {entry.qcSign || '—'}
            </Typography>
            <Typography variant="body2">
              <Typography
                component="span"
                variant="body2"
                style={BOLD_LABEL_STYLE}
              >
                Remarks:
              </Typography>{' '}
              {entry.remarks || '—'}
            </Typography>
          </Box>
        </Paper>
      ))}

      <Paper className="w-full self-stretch p-4">
        <Typography variant="h5" className="mb-3">
          Final Total
        </Typography>
        <TableContainer className="w-full overflow-x-auto">
          <Table size="small">
            <TableHead>
              <TableRow>
                {MOULDING_QTY_ROWS.map((row) => (
                  <TableCell key={row.key}>{row.label}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                {MOULDING_QTY_ROWS.map((row) => (
                  <TableCell key={row.key}>
                    {(report.entries ?? []).reduce(
                      (sum, entry) => sum + qtyTotal(entry[row.key] ?? []),
                      0,
                    )}
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  )
}
