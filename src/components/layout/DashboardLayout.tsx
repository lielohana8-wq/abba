'use client';

import { Box, useTheme } from '@mui/material';
import { type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { Walkthrough } from '@/components/walkthrough/Walkthrough';
import { useUIStore } from '@/store';
import { SIDEBAR_WIDTH, SIDEBAR_COLLAPSED_WIDTH } from '@/config/navigation';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const theme = useTheme();
  const { sidebarCollapsed } = useUIStore();
  const drawerWidth = sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: theme.palette.background.default }}>
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: `calc(100% - ${drawerWidth}px)`,
          transition: 'width 0.2s ease',
        }}
      >
        <Header />
        <Box
          sx={{
            pt: '86px',
            px: { xs: 2, md: 3.5 },
            pb: 4,
            maxWidth: 1440,
            mx: 'auto',
          }}
        >
          {children}
        </Box>
      </Box>
      <Walkthrough />
    </Box>
  );
}
