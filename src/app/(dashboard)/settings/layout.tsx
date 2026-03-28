'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Box, Tabs, Tab, useTheme } from '@mui/material';
import { Settings, People, CreditCard } from '@mui/icons-material';
import { PageHeader } from '@/components/ui';

const SETTINGS_TABS = [
  { label: 'Factory', href: '/settings/factory', icon: <Settings sx={{ fontSize: 18 }} /> },
  { label: 'Employees', href: '/settings/employees', icon: <People sx={{ fontSize: 18 }} /> },
  { label: 'Subscription', href: '/settings/subscription', icon: <CreditCard sx={{ fontSize: 18 }} /> },
];

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const theme = useTheme();

  const activeTab = SETTINGS_TABS.findIndex((t) => pathname.startsWith(t.href));

  return (
    <Box>
      <PageHeader title="Settings" subtitle="Manage your factory, team, and subscription" />

      <Tabs
        value={activeTab === -1 ? 0 : activeTab}
        onChange={(_, i) => router.push(SETTINGS_TABS[i].href)}
        sx={{
          mb: 3,
          borderBottom: `1px solid ${theme.palette.divider}`,
          '& .MuiTab-root': {
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '0.875rem',
            minHeight: 48,
          },
        }}
      >
        {SETTINGS_TABS.map((tab) => (
          <Tab key={tab.href} label={tab.label} icon={tab.icon} iconPosition="start" />
        ))}
      </Tabs>

      {children}
    </Box>
  );
}
