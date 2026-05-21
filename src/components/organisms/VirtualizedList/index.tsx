import { memo } from 'react';
import { Virtuoso } from 'react-virtuoso';
import { ListItem, Paper } from '@mui/material';

interface VirtualizedListProps {
  data: any[];
  renderItem: (item: any, index: number) => React.ReactNode;
  height?: number;
  itemHeight?: number;
}

export const VirtualizedList = memo(
  ({ data, renderItem, height = 400, itemHeight = 50 }: VirtualizedListProps) => {
    return (
      <Paper sx={{ height, overflow: 'hidden' }}>
        <Virtuoso
          style={{ height: '100%' }}
          data={data}
          itemContent={(index, item) => (
            <ListItem divider sx={{ height: itemHeight }}>
              {renderItem(item, index)}
            </ListItem>
          )}
        />
      </Paper>
    );
  }
);
