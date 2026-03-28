'use client';

import { useState } from 'react';
import {
  Box, Typography, Stack, Button, Card, CardContent, TextField, InputAdornment,
  Avatar, Chip, IconButton, Dialog, DialogTitle, DialogContent, DialogActions,
  MenuItem, alpha, useTheme, Tabs, Tab,
} from '@mui/material';
import {
  Add, Search, Edit, Block, CheckCircle, MoreVert, Person,
  Phone, Badge, Close, FilterList,
} from '@mui/icons-material';
import { PageHeader, SectionCard } from '@/components/ui';

interface EmployeeRow {
  id: string;
  fullName: string;
  phone: string;
  department: string;
  departmentColor: string;
  jobTitle: string;
  employeeCode: string;
  role: string;
  isActive: boolean;
  totalIdeas: number;
  lastLogin: string;
}

const employees: EmployeeRow[] = [
  { id: '1', fullName: 'David Martinez', phone: '+1-555-0101', department: 'Production', departmentColor: '#3B82F6', jobTitle: 'Line Supervisor', employeeCode: 'EMP-001', role: 'MANAGER', isActive: true, totalIdeas: 14, lastLogin: '2h ago' },
  { id: '2', fullName: 'Sarah Kim', phone: '+1-555-0102', department: 'Warehouse', departmentColor: '#8B5CF6', jobTitle: 'Warehouse Lead', employeeCode: 'EMP-002', role: 'EMPLOYEE', isActive: true, totalIdeas: 11, lastLogin: '4h ago' },
  { id: '3', fullName: 'Mike Rivera', phone: '+1-555-0103', department: 'Packaging', departmentColor: '#F59E0B', jobTitle: 'Packaging Tech', employeeCode: 'EMP-003', role: 'EMPLOYEE', isActive: true, totalIdeas: 9, lastLogin: '1d ago' },
  { id: '4', fullName: 'Lisa Thompson', phone: '+1-555-0104', department: 'Maintenance', departmentColor: '#10B981', jobTitle: 'Maintenance Engineer', employeeCode: 'EMP-004', role: 'EMPLOYEE', isActive: true, totalIdeas: 8, lastLogin: '5h ago' },
  { id: '5', fullName: 'John Park', phone: '+1-555-0105', department: 'Quality', departmentColor: '#EF4444', jobTitle: 'QA Inspector', employeeCode: 'EMP-005', role: 'EMPLOYEE', isActive: true, totalIdeas: 6, lastLogin: '2d ago' },
  { id: '6', fullName: 'Anna Chen', phone: '+1-555-0106', department: 'Production', departmentColor: '#3B82F6', jobTitle: 'Operator', employeeCode: 'EMP-006', role: 'EMPLOYEE', isActive: false, totalIdeas: 3, lastLogin: '2w ago' },
];

const roles = ['FACTORY_ADMIN', 'MANAGER', 'EMPLOYEE'];
const departments = ['Production', 'Warehouse', 'Packaging', 'Maintenance', 'Quality', 'Logistics'];

export default function EmployeesSettingsPage() {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [tab, setTab] = useState(0);

  const filtered = employees.filter((e) => {
    const matchSearch = !search || e.fullName.toLowerCase().includes(search.toLowerCase()) || e.employeeCode.toLowerCase().includes(search.toLowerCase());
    const matchTab = tab === 0 ? true : tab === 1 ? e.isActive : !e.isActive;
    return matchSearch && matchTab;
  });

  const roleColors: Record<string, string> = {
    FACTORY_ADMIN: '#DC2626',
    MANAGER: '#F59E0B',
    EMPLOYEE: '#3B82F6',
  };

  return (
    <Box>
      <PageHeader
        title="Employee Management"
        subtitle={`${employees.length} employees across ${departments.length} departments`}
        action={{ label: 'Add Employee', onClick: () => setDialogOpen(true) }}
      />

      {/* Stats */}
      <Stack direction="row" spacing={2} mb={3} flexWrap="wrap" useFlexGap>
        {[
          { label: 'Total', value: employees.length, color: theme.palette.primary.main },
          { label: 'Active', value: employees.filter((e) => e.isActive).length, color: '#10B981' },
          { label: 'Inactive', value: employees.filter((e) => !e.isActive).length, color: '#94A3B8' },
          { label: 'Managers', value: employees.filter((e) => e.role !== 'EMPLOYEE').length, color: '#F59E0B' },
        ].map((stat) => (
          <Card key={stat.label} sx={{ px: 3, py: 2, minWidth: 120 }}>
            <Typography variant="h5" fontWeight={700} color={stat.color}>{stat.value}</Typography>
            <Typography variant="caption" color="text.secondary">{stat.label}</Typography>
          </Card>
        ))}
      </Stack>

      {/* Filters */}
      <Stack direction="row" spacing={2} mb={2} alignItems="center">
        <TextField
          placeholder="Search by name or code…"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: 320 }}
          InputProps={{
            startAdornment: <InputAdornment position="start"><Search sx={{ fontSize: 18 }} /></InputAdornment>,
          }}
        />
        <Tabs
          value={tab}
          onChange={(_, v) => setTab(v)}
          sx={{ '& .MuiTab-root': { minHeight: 40, fontSize: '0.8rem', fontWeight: 600 } }}
        >
          <Tab label="All" />
          <Tab label="Active" />
          <Tab label="Inactive" />
        </Tabs>
      </Stack>

      {/* Employee Table */}
      <Card>
        <Box sx={{ overflowX: 'auto' }}>
          <Box
            component="table"
            sx={{
              width: '100%',
              borderCollapse: 'collapse',
              '& th, & td': { px: 2.5, py: 1.8, textAlign: 'left' },
              '& th': { bgcolor: alpha(theme.palette.text.primary, 0.03), fontWeight: 600, fontSize: '0.78rem', color: 'text.secondary', whiteSpace: 'nowrap' },
              '& td': { fontSize: '0.875rem', borderTop: `1px solid ${theme.palette.divider}` },
              '& tr:hover td': { bgcolor: alpha(theme.palette.primary.main, 0.02) },
            }}
          >
            <thead>
              <tr>
                <th>Employee</th>
                <th>Code</th>
                <th>Department</th>
                <th>Role</th>
                <th>Ideas</th>
                <th>Status</th>
                <th>Last Login</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp) => (
                <tr key={emp.id}>
                  <td>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                      <Avatar sx={{ width: 34, height: 34, bgcolor: emp.departmentColor, fontSize: '0.8rem', fontWeight: 600 }}>
                        {emp.fullName.split(' ').map((n) => n[0]).join('')}
                      </Avatar>
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{emp.fullName}</Typography>
                        <Typography variant="caption" color="text.secondary">{emp.jobTitle}</Typography>
                      </Box>
                    </Stack>
                  </td>
                  <td><Typography variant="body2" fontFamily="monospace">{emp.employeeCode}</Typography></td>
                  <td>
                    <Chip
                      label={emp.department}
                      size="small"
                      sx={{ bgcolor: alpha(emp.departmentColor, 0.1), color: emp.departmentColor, fontWeight: 600, fontSize: '0.7rem' }}
                    />
                  </td>
                  <td>
                    <Chip
                      label={emp.role.replace('_', ' ')}
                      size="small"
                      sx={{ bgcolor: alpha(roleColors[emp.role] ?? '#94A3B8', 0.1), color: roleColors[emp.role], fontWeight: 600, fontSize: '0.7rem' }}
                    />
                  </td>
                  <td><Typography variant="body2" fontWeight={600}>{emp.totalIdeas}</Typography></td>
                  <td>
                    <Chip
                      icon={emp.isActive ? <CheckCircle sx={{ fontSize: 14 }} /> : <Block sx={{ fontSize: 14 }} />}
                      label={emp.isActive ? 'Active' : 'Inactive'}
                      size="small"
                      sx={{
                        bgcolor: alpha(emp.isActive ? '#10B981' : '#94A3B8', 0.1),
                        color: emp.isActive ? '#10B981' : '#94A3B8',
                        fontWeight: 600,
                        fontSize: '0.7rem',
                      }}
                    />
                  </td>
                  <td><Typography variant="caption" color="text.secondary">{emp.lastLogin}</Typography></td>
                  <td>
                    <IconButton size="small"><Edit sx={{ fontSize: 16 }} /></IconButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </Box>
        </Box>
      </Card>

      {/* Add Employee Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="h6" fontWeight={700}>Add Employee</Typography>
            <IconButton onClick={() => setDialogOpen(false)} size="small"><Close fontSize="small" /></IconButton>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2.5} pt={1}>
            <TextField label="Full Name" fullWidth placeholder="John Smith" />
            <TextField label="Phone Number" fullWidth placeholder="+1-555-0100" helperText="Used for SMS login verification" />
            <Stack direction="row" spacing={2}>
              <TextField label="Employee Code" fullWidth placeholder="EMP-007" />
              <TextField label="Job Title" fullWidth placeholder="Machine Operator" />
            </Stack>
            <TextField select label="Department" fullWidth defaultValue="">
              {departments.map((d) => <MenuItem key={d} value={d}>{d}</MenuItem>)}
            </TextField>
            <TextField select label="Role" fullWidth defaultValue="EMPLOYEE">
              {roles.map((r) => <MenuItem key={r} value={r}>{r.replace('_', ' ')}</MenuItem>)}
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2.5 }}>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setDialogOpen(false)}>Add Employee</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
