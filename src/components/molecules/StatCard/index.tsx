import type { ReactNode } from 'react';
import { Card, CardContent, Stack, Typography } from '@mui/material';

interface StatCardRootProps {
  children: ReactNode;
}

interface StatCardSectionProps {
  children: ReactNode;
}

const Root = ({ children }: StatCardRootProps) => {
  return (
    <Card sx={{ borderRadius: 4, boxShadow: '0 12px 32px #0f172a12' }}>
      <CardContent>{children}</CardContent>
    </Card>
  );
};

const Header = ({ children }: StatCardSectionProps) => {
  return (
    <Typography color="text.secondary" fontSize="0.85rem" fontWeight={700}>
      {children}
    </Typography>
  );
};

const Value = ({ children }: StatCardSectionProps) => {
  return (
    <Typography variant="h4" sx={{ mt: 0.75, fontWeight: 800 }}>
      {children}
    </Typography>
  );
};

const Trend = ({ children }: StatCardSectionProps) => {
  return (
    <Typography sx={{ mt: 1.5, color: '#059669', fontSize: '0.85rem', fontWeight: 700 }}>
      {children}
    </Typography>
  );
};

const Body = ({ children }: StatCardSectionProps) => {
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
      {children}
    </Stack>
  );
};

export const StatCard = Object.assign(Root, {
  Body,
  Header,
  Value,
  Trend,
});
