'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Stack,
  Divider,
  Avatar,
  Chip,
  Tooltip,
  IconButton,
  useTheme,
  alpha,
} from '@mui/material';
import {
  Dashboard,
  Lightbulb,
  Chat,
  AutoAwesome,
  Calculate,
  Map,
  EmojiEvents,
  Campaign,
  Timeline,
  BarChart,
  MenuBook,
  HelpOutline,
  Settings,
  People,
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Factory as FactoryIcon,
} from '@mui/icons-material';
import { NAV_ITEMS, ADMIN_NAV_ITEMS, SIDEBAR_WIDTH, SIDEBAR_COLLAPSED_WIDTH } from '@/config/navigation';
import { useUIStore, useAuthStore } from '@/store';
import type { NavItem } from '@/types';

const ICON_MAP: Record<string, React.ElementType> = {
  Dashboard,
  Lightbulb,
  Chat,
  AutoAwesome,
  Calculate,
  Map,
  EmojiEvents,
  Campaign,
  Timeline,
  BarChart,
  MenuBook,
  HelpOutline,
  Settings,
  People,
  CreditCard,
  Factory: FactoryIcon,
};

function NavItemRow({ item, collapsed }: { item: NavItem; collapsed: boolean }) {
  const pathname = usePathname();
  const theme = useTheme();
  const isActive = pathname === item.href;
  const Icon = ICON_MAP[item.icon] ?? Dashboard;

  const button = (
    <ListItemButton
      component={Link}
      href={item.href}
      selected={isActive}
      sx={{
        borderRadius: 2.5,
        mb: 0.5,
        px: collapsed ? 1.5 : 2,
        py: 1.1,
        justifyContent: collapsed ? 'center' : 'flex-start',
        '&.Mui-selected': {
          bgcolor: alpha(theme.palette.primary.main, 0.1),
          color: theme.palette.primary.main,
          '& .MuiListItemIcon-root': { color: theme.palette.primary.main },
          '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.15) },
        },
        '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.06) },
        transition: 'all 0.15s ease',
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: collapsed ? 0 : 40,
          color: isActive ? theme.palette.primary.main : theme.palette.text.secondary,
        }}
      >
        <Icon fontSize="small" />
      </ListItemIcon>
      {!collapsed && (
        <ListItemText
          primary={item.label}
          primaryTypographyProps={{
            fontSize: '0.875rem',
            fontWeight: isActive ? 600 : 500,
          }}
        />
      )}
      {!collapsed && item.badge && (
        <Chip
          size="small"
          label={item.badge}
          color="primary"
          sx={{ height: 22, fontSize: '0.7rem', fontWeight: 700 }}
        />
      )}
    </ListItemButton>
  );

  return (
    <ListItem disablePadding sx={{ px: 1 }}>
      {collapsed ? <Tooltip title={item.label} placement="right">{button}</Tooltip> : button}
    </ListItem>
  );
}

export function Sidebar() {
  const theme = useTheme();
  const { sidebarCollapsed, toggleCollapse } = useUIStore();
  const { user, factory } = useAuthStore();
  const width = sidebarCollapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH;

  return (
    <Drawer
      variant="permanent"
      sx={{
        width,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width,
          boxSizing: 'border-box',
          bgcolor: theme.palette.background.paper,
          borderRight: `1px solid ${theme.palette.divider}`,
          transition: 'width 0.2s ease',
          overflowX: 'hidden',
        },
      }}
    >
      {/* Logo */}
      <Stack
        direction="row"
        alignItems="center"
        justifyContent={sidebarCollapsed ? 'center' : 'space-between'}
        sx={{ px: 2, py: 2.5, minHeight: 70 }}
      >
        {!sidebarCollapsed && (
          <Stack direction="row" alignItems="center" spacing={1.5}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                bgcolor: theme.palette.primary.main,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Lightbulb sx={{ color: '#fff', fontSize: 20 }} />
            </Box>
            <Box>
              <Typography variant="subtitle2" fontWeight={700} lineHeight={1.2}>
                Factory
              </Typography>
              <Typography variant="caption" color="text.secondary" lineHeight={1}>
                Innovation Hub
              </Typography>
            </Box>
          </Stack>
        )}
        <IconButton size="small" onClick={toggleCollapse} sx={{ ml: sidebarCollapsed ? 0 : 'auto' }}>
          {sidebarCollapsed ? <ChevronRight fontSize="small" /> : <ChevronLeft fontSize="small" />}
        </IconButton>
      </Stack>

      <Divider />

      {/* Main Nav */}
      <Box sx={{ flex: 1, overflowY: 'auto', py: 1 }}>
        <List disablePadding>
          {NAV_ITEMS.map((item) => (
            <NavItemRow key={item.href} item={item} collapsed={sidebarCollapsed} />
          ))}
        </List>

        <Divider sx={{ mx: 2, my: 1.5 }} />

        {/* Admin Section */}
        {!sidebarCollapsed && (
          <Typography
            variant="overline"
            sx={{ px: 3, py: 1, display: 'block', color: 'text.secondary', fontSize: '0.68rem' }}
          >
            Administration
          </Typography>
        )}
        <List disablePadding>
          {ADMIN_NAV_ITEMS.map((item) => (
            <NavItemRow key={item.href} item={item} collapsed={sidebarCollapsed} />
          ))}
        </List>
      </Box>

      {/* User Profile */}
      <Divider />
      <Stack
        direction="row"
        alignItems="center"
        spacing={1.5}
        sx={{ p: 2, justifyContent: sidebarCollapsed ? 'center' : 'flex-start' }}
      >
        <Avatar
          sx={{
            width: 36,
            height: 36,
            bgcolor: theme.palette.primary.main,
            fontSize: '0.85rem',
            fontWeight: 600,
          }}
        >
          {user?.fullName?.charAt(0) ?? 'U'}
        </Avatar>
        {!sidebarCollapsed && (
          <Box sx={{ overflow: 'hidden' }}>
            <Typography variant="body2" fontWeight={600} noWrap>
              {user?.fullName ?? 'User'}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap>
              {factory?.name ?? 'Factory'}
            </Typography>
          </Box>
        )}
      </Stack>
    </Drawer>
  );
}
