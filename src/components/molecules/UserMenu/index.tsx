import { useState } from 'react';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { Logout, Person, ExpandMore } from '@mui/icons-material';
import { Box, Button, Menu, MenuItem, Typography } from '@mui/material';

export const UserMenu = () => {
  const { user, signOut } = useAuth();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  if (!user) return null;

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    signOut();
    handleClose();
  };

  return (
    <Box>
      <Button
        onClick={handleClick}
        endIcon={<ExpandMore />}
        sx={{
          textTransform: 'none',
          color: 'inherit',
          padding: '0.5rem 1rem',
          border: '1px solid #e5e7eb',
          borderRadius: '0.5rem',
          backgroundColor: '#f3f4f6',
          fontSize: '0.875rem',
          fontWeight: 500,
          '&:hover': {
            backgroundColor: '#e5e7eb',
          },
        }}
      >
        <Person sx={{ mr: 1, fontSize: 18 }} />
        {user.email}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem disabled>
          <Box>
            <Typography variant="body2" fontWeight={500}>
              {user.email}
            </Typography>
            <Typography variant="caption" color="textSecondary">
              {user.role}
            </Typography>
          </Box>
        </MenuItem>
        <MenuItem
          onClick={handleLogout}
          sx={{
            color: '#dc2626',
            '&:hover': {
              backgroundColor: '#fee2e2',
            },
          }}
        >
          <Logout sx={{ mr: 1, fontSize: 18 }} />
          Logout
        </MenuItem>
      </Menu>
    </Box>
  );
};
