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
import MouldingReportHeaderForm from '@/features/moulding/components/MouldingReportHeaderForm'
import MouldingReportMoulderSection from '@/features/moulding/components/MouldingReportMoulderSection'
import { useMouldingReportCreate } from '@/features/moulding/hooks/useMouldingReportCreate'
import { finalRowTotal, MOULDING_QTY_ROWS } from '@/features/moulding/utils/mouldingReportForm'

export default function MouldingReportCreatePage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const reportId = id ? Number(id) : undefined
  const isEdit = reportId != null && Number.isFinite(reportId)
  const {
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
  } = useMouldingReportCreate(isEdit ? reportId : undefined)

  if (loading) {
    return (
      <Box className="flex w-full justify-center p-8">
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Box className="flex w-full min-w-0 max-w-[1700px] flex-col gap-4 self-stretch">
      <Box className="flex flex-wrap items-center justify-between gap-2">
        <Typography variant="h4" component="h2">
          {isEdit ? 'Edit Moulding Report' : 'Create Moulding Report'}
        </Typography>
        <Button
          variant="outlined"
          size="small"
          onClick={() => navigate('/moulding')}
        >
          Back to Moulding Report List
        </Button>
      </Box>

      {error ? <Alert severity="error">{error}</Alert> : null}
      {successMessage ? <Alert severity="success">{successMessage}</Alert> : null}

      <MouldingReportHeaderForm
        header={form.header}
        onHeaderChange={setHeaderField}
        onPersonNameChange={setPersonName}
        onAddPerson={addPerson}
        onRemovePerson={removePerson}
      />

      {form.sections.map((section, index) => (
        <MouldingReportMoulderSection
          key={section.id}
          index={index + 1}
          section={section}
          canRemove={form.sections.length > 1}
          onSectionFieldChange={setSectionField}
          onSlotQtyChange={setSlotQty}
          onRemove={removeSection}
        />
      ))}

      <Box className="flex flex-wrap gap-2">
        <Button variant="outlined" onClick={addSection} disabled={saving}>
          Add moulder section
        </Button>
      </Box>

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
                    {finalRowTotal(form.sections, row.key)}
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Box className="flex flex-wrap gap-2">
        <Button
          variant="contained"
          onClick={() => {
            void generateReport().then((savedReportId) => {
              if (!isEdit && savedReportId != null) {
                navigate(`/moulding/${savedReportId}`)
              }
            })
          }}
          disabled={saving}
        >
          {saving
            ? 'Saving…'
            : isEdit
              ? 'Update Moulding Report'
              : 'Generate Moulding Report'}
        </Button>
      </Box>
    </Box>
  )
}
