import { memo, useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, TablePagination, TextField, IconButton, Menu, MenuItem } from '@mui/material';
import { ArrowUpward, ArrowDownward, FilterList } from '@mui/icons-material';
import { Virtuoso } from 'react-virtuoso';

interface Column<T> {
  key: keyof T;
  label: string;
  sortable?: boolean;
  filterable?: boolean;
  width?: number;
}

interface PaginationConfig {
  page: number;
  rowsPerPage: number;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  onRowClick?: (row: T) => void;
  pagination?: PaginationConfig;
  loading?: boolean;
  enableVirtualization?: boolean;
  enableFiltering?: boolean;
}

export const DataTable = memo(<T extends Record<string, any>>({
  data,
  columns,
  onRowClick,
  pagination,
  loading = false,
  enableVirtualization = false,
  enableFiltering = false,
}: DataTableProps<T>) => {
  const [sortConfig, setSortConfig] = useState<{ key: keyof T; direction: 'asc' | 'desc' } | null>(null);
  const [filterAnchorEl, setFilterAnchorEl] = useState<null | HTMLElement>(null);
  const [filterColumn, setFilterColumn] = useState<keyof T | null>(null);
  const [filterValue, setFilterValue] = useState('');

  const handleSort = (key: keyof T) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const handleFilterClick = (event: React.MouseEvent<HTMLElement>, key: keyof T) => {
    setFilterAnchorEl(event.currentTarget);
    setFilterColumn(key);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
    setFilterColumn(null);
    setFilterValue('');
  };

  const filteredAndSortedData = useMemo(() => {
    let result = [...data];

    // Apply filter
    if (filterColumn && filterValue) {
      result = result.filter((row) => {
        const value = String(row[filterColumn]).toLowerCase();
        return value.includes(filterValue.toLowerCase());
      });
    }

    // Apply sort
    if (sortConfig) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, sortConfig, filterColumn, filterValue]);

  const paginatedData = useMemo(() => {
    if (!pagination) return filteredAndSortedData;
    const startIndex = pagination.page * pagination.rowsPerPage;
    return filteredAndSortedData.slice(startIndex, startIndex + pagination.rowsPerPage);
  }, [filteredAndSortedData, pagination]);

  const renderRow = (row: T, index: number) => (
    <TableRow
      key={index}
      hover
      onClick={() => onRowClick?.(row)}
      sx={{ cursor: onRowClick ? 'pointer' : 'default' }}
    >
      {columns.map((column) => (
        <TableCell key={String(column.key)} style={{ width: column.width }}>
          {String(row[column.key])}
        </TableCell>
      ))}
    </TableRow>
  );

  if (loading) {
    return (
      <TableContainer component={Paper}>
        <div style={{ padding: '2rem', textAlign: 'center' }}>Loading...</div>
      </TableContainer>
    );
  }

  return (
    <TableContainer component={Paper}>
      <Table stickyHeader>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell key={String(column.key)} style={{ width: column.width }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {column.label}
                  {column.sortable && (
                    <IconButton size="small" onClick={() => handleSort(column.key)}>
                      {sortConfig?.key === column.key ? (
                        sortConfig.direction === 'asc' ? <ArrowUpward fontSize="small" /> : <ArrowDownward fontSize="small" />
                      ) : (
                        <ArrowUpward fontSize="small" sx={{ opacity: 0.3 }} />
                      )}
                    </IconButton>
                  )}
                  {column.filterable && enableFiltering && (
                    <IconButton size="small" onClick={(e) => handleFilterClick(e, column.key)}>
                      <FilterList fontSize="small" />
                    </IconButton>
                  )}
                </div>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
      </Table>

      {enableVirtualization ? (
        <div style={{ height: '400px' }}>
          <Virtuoso
            style={{ height: '100%' }}
            data={paginatedData}
            itemContent={(index, row) => renderRow(row, index)}
          />
        </div>
      ) : (
        <TableBody>
          {paginatedData.map((row, index) => renderRow(row, index))}
        </TableBody>
      )}

      {pagination && (
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={filteredAndSortedData.length}
          rowsPerPage={pagination.rowsPerPage}
          page={pagination.page}
          onPageChange={(_, page) => pagination.onPageChange(page)}
          onRowsPerPageChange={(e) => pagination.onRowsPerPageChange(parseInt(e.target.value, 10))}
        />
      )}

      <Menu
        anchorEl={filterAnchorEl}
        open={Boolean(filterAnchorEl)}
        onClose={handleFilterClose}
      >
        <MenuItem>
          <TextField
            autoFocus
            placeholder="Filter..."
            value={filterValue}
            onChange={(e) => setFilterValue(e.target.value)}
            fullWidth
          />
        </MenuItem>
      </Menu>
    </TableContainer>
  );
});
