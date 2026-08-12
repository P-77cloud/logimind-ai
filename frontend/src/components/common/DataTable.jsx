import React from 'react';
import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TablePagination,
  Box,
  Typography,
  CircularProgress,
  Skeleton,
} from '@mui/material';
import InboxIcon from '@mui/icons-material/Inbox';

const DataTable = ({
  columns = [],
  rows = [],
  loading = false,
  page = 0,
  rowsPerPage = 10,
  totalElements = 0,
  onPageChange,
  onRowsPerPageChange,
  emptyMessage = 'No records found',
}) => {
  return (
    <Paper sx={{ width: '100%', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
      <TableContainer sx={{ maxHeight: 650 }}>
        <Table stickyHeader aria-label="customized data table">
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell
                  key={col.field || col.headerName}
                  align={col.align || 'left'}
                  style={{ minWidth: col.minWidth, width: col.width }}
                >
                  {col.headerName}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <TableRow key={`skeleton-${idx}`}>
                  {columns.map((col, cIdx) => (
                    <TableCell key={`sk-cell-${cIdx}`}>
                      <Skeleton variant="text" width="80%" height={24} sx={{ bgcolor: 'rgba(255, 255, 255, 0.05)' }} />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : rows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length} align="center" sx={{ py: 6 }}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.6 }}>
                    <InboxIcon sx={{ fontSize: 48, mb: 1, color: '#64748b' }} />
                    <Typography variant="body1" sx={{ color: '#94a3b8' }}>
                      {emptyMessage}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row, index) => (
                <TableRow hover key={row.id || index}>
                  {columns.map((col) => {
                    const value = row[col.field];
                    return (
                      <TableCell key={col.field || col.headerName} align={col.align || 'left'}>
                        {col.renderCell ? col.renderCell(row) : value !== undefined && value !== null ? String(value) : '-'}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      {onPageChange && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={totalElements}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
          sx={{
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            color: '#94a3b8',
          }}
        />
      )}
    </Paper>
  );
};

export default DataTable;
