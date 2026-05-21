import { CircularProgress, Box } from '@mui/material';

export const LoadingSpinner = ({ size = 40 }: { size?: number }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '200px',
      }}
    >
      <CircularProgress size={size} />
    </Box>
  );
};
