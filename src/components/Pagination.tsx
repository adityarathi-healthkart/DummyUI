import { Box, Pagination as MuiPagination, Typography } from './mui'

interface PaginationProps {
  page: number
  pageSize: number
  total: number
  totalPages: number
  disabled?: boolean
  onPageChange: (page: number) => void
}

export default function Pagination({
  page,
  pageSize,
  total,
  totalPages,
  disabled = false,
  onPageChange,
}: PaginationProps) {
  if (total <= 0) {
    return null
  }

  const startItem = (page - 1) * pageSize + 1
  const endItem = Math.min(page * pageSize, total)

  return (
    <Box className="flex w-full flex-col items-center gap-1">
      <Typography variant="body2" className="w-full">
        Showing {startItem} - {endItem} of {total} results
      </Typography>
      {totalPages > 1 ? (
        <MuiPagination
          count={totalPages}
          page={page}
          onChange={(_event, nextPage) => onPageChange(nextPage)}
          variant="outlined"
          shape="rounded"
          color="primary"
          disabled={disabled}
          showFirstButton
          showLastButton
        />
      ) : null}
    </Box>
  )
}
