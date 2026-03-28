'use client';

import { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Stack, TextField, InputAdornment,
  Chip, Select, MenuItem, FormControl, InputLabel, alpha, useTheme, CardActionArea,
} from '@mui/material';
import { Search, MenuBook, CheckCircle, Schedule, Lightbulb } from '@mui/icons-material';
import { PageHeader, StatusChip } from '@/components/ui';

const knowledgeItems = [
  { id: '1', title: 'Automated conveyor belt alignment sensor', dept: 'Production', status: 'COMPLETED', savings: 12400, tags: ['automation', 'sensors'], date: 'Mar 2024' },
  { id: '2', title: 'LED lighting upgrade in warehouse zone B', dept: 'Warehouse', status: 'IN_IMPLEMENTATION', savings: 8200, tags: ['energy', 'lighting'], date: 'Apr 2024' },
  { id: '3', title: 'Predictive maintenance for CNC machines', dept: 'Maintenance', status: 'COMPLETED', savings: 18600, tags: ['predictive', 'maintenance'], date: 'Feb 2024' },
  { id: '4', title: 'Recyclable packaging insert redesign', dept: 'Packaging', status: 'COMPLETED', savings: 6800, tags: ['sustainability', 'packaging'], date: 'Jan 2024' },
  { id: '5', title: 'Batch quality sampling optimization', dept: 'Quality', status: 'COMPLETED', savings: 5200, tags: ['quality', 'sampling'], date: 'Mar 2024' },
  { id: '6', title: 'Shift handover digital checklist', dept: 'Production', status: 'COMPLETED', savings: 3400, tags: ['digital', 'operations'], date: 'Apr 2024' },
  { id: '7', title: 'Compressed air leak detection', dept: 'Maintenance', status: 'APPROVED', savings: 9600, tags: ['energy', 'detection'], date: 'May 2024' },
  { id: '8', title: 'Forklift route optimization', dept: 'Warehouse', status: 'COMPLETED', savings: 7100, tags: ['logistics', 'optimization'], date: 'Feb 2024' },
];

export default function KnowledgeBasePage() {
  const theme = useTheme();
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const filtered = knowledgeItems.filter((item) => {
    const matchSearch = !search || item.title.toLowerCase().includes(search.toLowerCase()) || item.tags.some((t) => t.includes(search.toLowerCase()));
    const matchDept = deptFilter === 'all' || item.dept === deptFilter;
    const matchStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  return (
    <Box>
      <PageHeader title="Knowledge Base" subtitle="Searchable repository of all factory ideas and innovations" />

      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ py: 2 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
            <TextField
              placeholder="Search by title, topic, or tag…"
              size="small" fullWidth
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{ startAdornment: <InputAdornment position="start"><Search sx={{ fontSize: 20, color: 'text.secondary' }} /></InputAdornment> }}
              sx={{ maxWidth: 400 }}
            />
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>Department</InputLabel>
              <Select value={deptFilter} label="Department" onChange={(e) => setDeptFilter(e.target.value)}>
                <MenuItem value="all">All</MenuItem>
                {['Production', 'Warehouse', 'Packaging', 'Maintenance', 'Quality'].map((d) => (
                  <MenuItem key={d} value={d}>{d}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>Status</InputLabel>
              <Select value={statusFilter} label="Status" onChange={(e) => setStatusFilter(e.target.value)}>
                <MenuItem value="all">All</MenuItem>
                <MenuItem value="COMPLETED">Completed</MenuItem>
                <MenuItem value="IN_IMPLEMENTATION">In Progress</MenuItem>
                <MenuItem value="APPROVED">Approved</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </CardContent>
      </Card>

      <Typography variant="body2" color="text.secondary" mb={2}>{filtered.length} results found</Typography>

      <Grid container spacing={2}>
        {filtered.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card sx={{ height: '100%', '&:hover': { borderColor: theme.palette.primary.main }, transition: 'all 0.2s' }}>
              <CardActionArea sx={{ height: '100%', p: 0 }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
                    <Chip label={item.dept} size="small" variant="outlined" sx={{ fontSize: '0.7rem' }} />
                    <StatusChip status={item.status} />
                  </Stack>
                  <Typography variant="subtitle2" fontWeight={600} mb={1}>{item.title}</Typography>
                  <Stack direction="row" spacing={0.5} mb={1.5} flexWrap="wrap" sx={{ gap: 0.5 }}>
                    {item.tags.map((t) => (
                      <Chip key={t} label={t} size="small" sx={{ height: 22, fontSize: '0.65rem', bgcolor: alpha(theme.palette.primary.main, 0.06) }} />
                    ))}
                  </Stack>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="caption" color="text.secondary">{item.date}</Typography>
                    <Typography variant="caption" fontWeight={700} color="success.main">${item.savings.toLocaleString()}/yr</Typography>
                  </Stack>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
