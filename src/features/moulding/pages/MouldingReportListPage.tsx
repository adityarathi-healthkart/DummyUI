import { useNavigate } from 'react-router-dom'
import { Pagination } from '@/components'
import { Alert, Box, Button, TablePagination, Typography } from '@/components/mui'
import MouldingReportSearchForm from '@/features/moulding/components/MouldingReportSearchForm'
import MouldingReportSearchResults from '@/features/moulding/components/MouldingReportSearchResults'
import { useMouldingReportList } from '@/features/moulding/hooks/useMouldingReportList'

export default function MouldingReportListPage() {
  const navigate = useNavigate()
  const {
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
    setPage,
    setPageSize,
    download,
    remove,
  } = useMouldingReportList()

  return (
    <Box className="flex w-full max-w-[1700px] flex-col gap-4 self-stretch">
      <Box className="flex flex-wrap items-center justify-between gap-2">
        <Typography variant="h4" component="h2">
          Moulding Report List
        </Typography>
        <Button
          variant="outlined"
          size="small"
          onClick={() => navigate('/moulding/create')}
        >
          Create New Moulding Report
        </Button>
      </Box>

      <MouldingReportSearchForm
        filters={filters}
        loading={loading}
        validationError={null}
        onFilterChange={setFilter}
        onSearch={search}
      />

      {actionError ? <Alert severity="error">{actionError}</Alert> : null}

      <Pagination
        page={page}
        pageSize={pageSize}
        total={total}
        totalPages={totalPages}
        disabled={loading}
        onPageChange={setPage}
      />

      <MouldingReportSearchResults
        rows={rows}
        loading={loading}
        error={error}
        onView={(id) => navigate(`/moulding/${id}`)}
        onEdit={(id) => navigate(`/moulding/${id}/edit`)}
        onDownload={(id) => {
          void download(id)
        }}
        onDelete={(id) => {
          if (window.confirm('Delete this moulding report?')) {
            void remove(id)
          }
        }}
      />

      {total > 0 ? (
        <TablePagination
          component="div"
          count={total}
          page={page - 1}
          onPageChange={(_event, nextPage) => setPage(nextPage + 1)}
          rowsPerPage={pageSize}
          onRowsPerPageChange={(event) => {
            setPageSize(Number(event.target.value))
          }}
          rowsPerPageOptions={[10, 20, 50]}
        />
      ) : null}
    </Box>
  )
}
