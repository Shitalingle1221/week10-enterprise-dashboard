import { memo } from 'react';
import { Virtuoso } from 'react-virtuoso';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

interface VirtualizedTableProps {
  data: any[];
  columns: { key: string; label: string; width?: number }[];
  height?: number;
  onRowClick?: (row: any) => void;
}

export const VirtualizedTable = memo(
  ({ data, columns, height = 400, onRowClick }: VirtualizedTableProps) => {
    return (
      <TableContainer component={Paper} sx={{ height }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.key} style={{ width: column.width, fontWeight: 'bold' }}>
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
        </Table>
        <TableBody>
          <Virtuoso
            style={{ height: '100%' }}
            data={data}
            itemContent={(_index, row) => (
              <TableRow
                hover
                onClick={() => onRowClick?.(row)}
                sx={{ cursor: onRowClick ? 'pointer' : 'default' }}
              >
                {columns.map((column) => (
                  <TableCell key={column.key}>{row[column.key]}</TableCell>
                ))}
              </TableRow>
            )}
          />
        </TableBody>
      </TableContainer>
    );
  }
);
