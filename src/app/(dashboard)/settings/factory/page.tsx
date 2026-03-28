'use client';

import { useState } from 'react';
import {
  Box, Grid, Typography, Stack, TextField, Button, Card, CardContent,
  Avatar, Chip, IconButton, Divider, alpha, useTheme,
} from '@mui/material';
import {
  Save, CloudUpload, Add, Close, Factory, Palette,
} from '@mui/icons-material';
import { PageHeader, SectionCard, TooltipHelp } from '@/components/ui';

const mockDepartments = [
  { id: '1', name: 'Production', color: '#3B82F6', employees: 18 },
  { id: '2', name: 'Warehouse', color: '#8B5CF6', employees: 12 },
  { id: '3', name: 'Packaging', color: '#F59E0B', employees: 9 },
  { id: '4', name: 'Maintenance', color: '#10B981', employees: 8 },
  { id: '5', name: 'Quality', color: '#EF4444', employees: 7 },
  { id: '6', name: 'Logistics', color: '#0891B2', employees: 6 },
];

const COLORS = ['#3B82F6', '#8B5CF6', '#F59E0B', '#10B981', '#EF4444', '#0891B2', '#EC4899', '#84CC16'];

export default function FactorySettingsPage() {
  const theme = useTheme();
  const [factoryName, setFactoryName] = useState('Acme Manufacturing');
  const [factoryCode, setFactoryCode] = useState('ACME-001');
  const [address, setAddress] = useState('1234 Industrial Blvd, Springfield, IL');
  const [newDept, setNewDept] = useState('');
  const [newDeptColor, setNewDeptColor] = useState('#3B82F6');

  return (
    <Box>
      <PageHeader title="Factory Settings" subtitle="Manage your factory profile and departments" />

      <Grid container spacing={3}>
        {/* Factory Profile */}
        <Grid item xs={12} md={7}>
          <SectionCard title="Factory Profile" tooltip="Your factory's public identity in the system">
            <Stack spacing={3}>
              <Stack direction="row" spacing={3} alignItems="center">
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    bgcolor: theme.palette.primary.main,
                    fontSize: '2rem',
                    fontWeight: 700,
                  }}
                >
                  A
                </Avatar>
                <Box>
                  <Button variant="outlined" startIcon={<CloudUpload />} size="small">
                    Upload Logo
                  </Button>
                  <Typography variant="caption" display="block" color="text.secondary" mt={0.5}>
                    PNG, JPG up to 2MB. Recommended: 200×200px
                  </Typography>
                </Box>
              </Stack>

              <TextField
                label="Factory Name"
                value={factoryName}
                onChange={(e) => setFactoryName(e.target.value)}
                fullWidth
              />
              <TextField
                label="Factory Code"
                value={factoryCode}
                onChange={(e) => setFactoryCode(e.target.value)}
                fullWidth
                helperText="Unique identifier used for login and data isolation"
              />
              <TextField
                label="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                fullWidth
                multiline
                rows={2}
              />

              <Button variant="contained" startIcon={<Save />} sx={{ alignSelf: 'flex-start' }}>
                Save Changes
              </Button>
            </Stack>
          </SectionCard>
        </Grid>

        {/* Departments */}
        <Grid item xs={12} md={5}>
          <SectionCard title="Departments" tooltip="Factory departments organize employees and ideas">
            <Stack spacing={1.5} mb={3}>
              {mockDepartments.map((dept) => (
                <Card key={dept.id} variant="outlined" sx={{ borderRadius: 2.5 }}>
                  <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                      <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Box sx={{ width: 14, height: 14, borderRadius: 1, bgcolor: dept.color }} />
                        <Typography variant="body2" fontWeight={600}>{dept.name}</Typography>
                      </Stack>
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Chip label={`${dept.employees} employees`} size="small" sx={{ fontSize: '0.7rem' }} />
                        <IconButton size="small" sx={{ opacity: 0.5 }}>
                          <Close sx={{ fontSize: 14 }} />
                        </IconButton>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>

            <Divider sx={{ mb: 2 }} />

            <Typography variant="subtitle2" fontWeight={600} mb={1.5}>
              Add Department
            </Typography>
            <Stack direction="row" spacing={1.5} alignItems="flex-end">
              <TextField
                label="Department Name"
                size="small"
                value={newDept}
                onChange={(e) => setNewDept(e.target.value)}
                sx={{ flex: 1 }}
              />
              <Button variant="contained" startIcon={<Add />} size="medium" disabled={!newDept.trim()}>
                Add
              </Button>
            </Stack>
            <Stack direction="row" spacing={0.5} mt={1.5}>
              {COLORS.map((c) => (
                <Box
                  key={c}
                  onClick={() => setNewDeptColor(c)}
                  sx={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    bgcolor: c,
                    cursor: 'pointer',
                    border: newDeptColor === c ? `3px solid ${theme.palette.text.primary}` : '3px solid transparent',
                    transition: 'border 0.15s ease',
                  }}
                />
              ))}
            </Stack>
          </SectionCard>
        </Grid>

        {/* Danger Zone */}
        <Grid item xs={12}>
          <Card sx={{ border: `1px solid ${alpha(theme.palette.error.main, 0.3)}`, borderRadius: 4 }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" fontWeight={600} color="error.main" mb={1}>
                Danger Zone
              </Typography>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Box>
                  <Typography variant="body2" fontWeight={600}>Delete Factory</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Permanently delete this factory and all associated data. This action cannot be undone.
                  </Typography>
                </Box>
                <Button variant="outlined" color="error" size="small">
                  Delete Factory
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
