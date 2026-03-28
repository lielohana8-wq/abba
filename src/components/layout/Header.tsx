'use client';

import {
  AppBar,
  Toolbar,
  Stack,
  Typography,
  IconButton,
  Badge,
  TextField,
  InputAdornment,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Box,
  useTheme,
  alpha,
  Tooltip,
} from '@mui/material';
import {
  Search,
  Notifications,
  DarkMode,
  LightMode,
  HelpOutline,
  Logout,
  Person,
  Settings,
} from '@mui/icons-material';
import { useState } from 'react';
import { useThemeMode } from '@/theme/ThemeProvider';
import { useUIStore, useAuthStore } from '@/store';
import { SIDEBAR_WIDTH, SIDEBAR_COLLAPSED_WIDTH } from '@/config/navigation';

export function Header() {
  const theme = useTheme();
  const { mode, toggleMode } = useThemeMode();
  const { sidebarCollapsed, notificationCount } = useUIStore();
  const { user, logout } = useAuthStore();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const drawerWidth = sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        bgcolor: alpha(theme.palette.background.paper, 0.8),
        backdropFilter: 'blur(12px)',
        borderBottom: `1px solid ${theme.palette.divider}`,
        transition: 'width 0.2s ease, margin-left 0.2s ease',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 3 }, minHeight: 70 }}>
        {/* Search */}
        <TextField
          placeholder="Search ideas, employees, campaigns…"
          size="small"
          sx={{
            width: 380,
            '& .MuiOutlinedInput-root': {
              bgcolor: alpha(theme.palette.text.primary, 0.04),
              borderRadius: 2.5,
              '& fieldset': { border: 'none' },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: 'text.secondary', fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
        />

        {/* Actions */}
        <Stack direction="row" alignItems="center" spacing={1}>
          <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
            <IconButton onClick={toggleMode} size="small">
              {mode === 'light' ? <DarkMode fontSize="small" /> : <LightMode fontSize="small" />}
            </IconButton>
          </Tooltip>

          <Tooltip title="Help">
            <IconButton size="small">
              <HelpOutline fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Notifications">
            <IconButton size="small">
              <Badge badgeContent={notificationCount} color="error" max={99}>
                <Notifications fontSize="small" />
              </Badge>
            </IconButton>
          </Tooltip>

          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />

          <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} size="small">
            <Avatar
              sx={{
                width: 34,
                height: 34,
                bgcolor: theme.palette.primary.main,
                fontSize: '0.8rem',
                fontWeight: 600,
              }}
            >
              {user?.fullName?.charAt(0) ?? 'U'}
            </Avatar>
          </IconButton>

          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
            PaperProps={{
              sx: {
                minWidth: 200,
                borderRadius: 3,
                mt: 1,
                boxShadow: '0 10px 40px rgba(0,0,0,0.12)',
              },
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography variant="subtitle2" fontWeight={600}>
                {user?.fullName ?? 'User'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {user?.jobTitle ?? 'Employee'}
              </Typography>
            </Box>
            <Divider />
            <MenuItem sx={{ py: 1.2 }}>
              <Person fontSize="small" sx={{ mr: 1.5, color: 'text.secondary' }} />
              <Typography variant="body2">Profile</Typography>
            </MenuItem>
            <MenuItem sx={{ py: 1.2 }}>
              <Settings fontSize="small" sx={{ mr: 1.5, color: 'text.secondary' }} />
              <Typography variant="body2">Settings</Typography>
            </MenuItem>
            <Divider />
            <MenuItem onClick={logout} sx={{ py: 1.2, color: 'error.main' }}>
              <Logout fontSize="small" sx={{ mr: 1.5 }} />
              <Typography variant="body2">Sign Out</Typography>
            </MenuItem>
          </Menu>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
