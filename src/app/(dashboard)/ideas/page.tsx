'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Grid, Box, Typography, Stack, Card, CardContent, CardActionArea,
  TextField, InputAdornment, Select, MenuItem, FormControl, InputLabel,
  Chip, Avatar, Pagination, ToggleButtonGroup, ToggleButton,
  alpha, useTheme,
} from '@mui/material';
import { Search, GridView, ViewList, Lightbulb, FilterList } from '@mui/icons-material';
import { PageHeader, StatusChip, EmptyState } from '@/components/ui';
import { IDEA_STATUS_CONFIG } from '@/config/navigation';

// ─── Mock Data ───────────────────────────────────────────────

const mockIdeas = Array.from({ length: 24 }, (_, i) => ({
  id: `idea-${i + 1}`,
  title: [
    'Automated conveyor belt alignment sensor',
    'LED lighting upgrade in warehouse zone B',
    'Reusable packaging insert design',
    'Predictive maintenance schedule for CNC',
    'Batch quality sampling optimization',
    'Compressed air leak detection system',
    'Shift handover digital checklist',
    'Recyclable material sorting station',
  ][i % 8],
  description: 'Implement an improvement to reduce waste and increase productivity across the factory floor operations.',
  status: ['SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'IN_IMPLEMENTATION', 'COMPLETED', 'REJECTED'][i % 6],
  department: ['Production', 'Warehouse', 'Packaging', 'Maintenance', 'Quality'][i % 5],
  departmentColor: ['#3B82F6', '#8B5CF6', '#F59E0B', '#10B981', '#EF4444'][i % 5],
  author: ['David M.', 'Sarah K.', 'Mike R.', 'Lisa T.', 'John P.'][i % 5],
  estimatedSavings: Math.floor(Math.random() * 15000) + 1000,
  createdAt: new Date(Date.now() - Math.floor(Math.random() * 30) * 86400000).toLocaleDateString(),
}));

// ─── Component ───────────────────────────────────────────────

export default function IdeasPage() {
  const theme = useTheme();
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [deptFilter, setDeptFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);

  const filtered = mockIdeas.filter((idea) => {
    const matchSearch = !search || idea.title.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || idea.status === statusFilter;
    const matchDept = deptFilter === 'all' || idea.department === deptFilter;
    return matchSearch && matchStatus && matchDept;
  });

  const pageSize = 12;
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  return (
    <Box data-tour="ideas-list">
      <PageHeader
        title="Ideas"
        subtitle={`${filtered.length} ideas across all departments`}
        action={{
          label: 'Submit Idea',
          onClick: () => router.push('/ideas/new'),
        }}
      />

      {/* ── Filters ──────────────────────────────────────── */}
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ py: 2 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems={{ md: 'center' }}>
            <TextField
              placeholder="Search ideas…"
              size="small"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              sx={{ minWidth: 280 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ fontSize: 20, color: 'text.secondary' }} />
                  </InputAdornment>
                ),
              }}
            />

            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                label="Status"
                onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              >
                <MenuItem value="all">All Statuses</MenuItem>
                {Object.entries(IDEA_STATUS_CONFIG).map(([key, cfg]) => (
                  <MenuItem key={key} value={key}>{cfg.label}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: 160 }}>
              <InputLabel>Department</InputLabel>
              <Select
                value={deptFilter}
                label="Department"
                onChange={(e) => { setDeptFilter(e.target.value); setPage(1); }}
              >
                <MenuItem value="all">All Departments</MenuItem>
                {['Production', 'Warehouse', 'Packaging', 'Maintenance', 'Quality'].map((d) => (
                  <MenuItem key={d} value={d}>{d}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <Box sx={{ flex: 1 }} />

            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(_, v) => v && setViewMode(v)}
              size="small"
            >
              <ToggleButton value="grid"><GridView fontSize="small" /></ToggleButton>
              <ToggleButton value="list"><ViewList fontSize="small" /></ToggleButton>
            </ToggleButtonGroup>
          </Stack>
        </CardContent>
      </Card>

      {/* ── Ideas Grid ───────────────────────────────────── */}
      {paginated.length === 0 ? (
        <EmptyState
          icon={<Lightbulb sx={{ fontSize: 48 }} />}
          title="No ideas found"
          description="Adjust your filters or submit a new idea to get started."
          action={{ label: 'Submit Idea', onClick: () => router.push('/ideas/new') }}
        />
      ) : (
        <Grid container spacing={2}>
          {paginated.map((idea) => (
            <Grid item xs={12} sm={viewMode === 'grid' ? 6 : 12} md={viewMode === 'grid' ? 4 : 12} key={idea.id}>
              <Card
                sx={{
                  height: '100%',
                  '&:hover': {
                    borderColor: theme.palette.primary.main,
                    transform: 'translateY(-2px)',
                    boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.1)}`,
                  },
                  transition: 'all 0.2s ease',
                }}
              >
                <CardActionArea
                  onClick={() => router.push(`/ideas/${idea.id}`)}
                  sx={{ height: '100%', p: 0 }}
                >
                  <CardContent sx={{ p: 2.5 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1.5}>
                      <Chip
                        label={idea.department}
                        size="small"
                        sx={{
                          bgcolor: alpha(idea.departmentColor, 0.1),
                          color: idea.departmentColor,
                          fontWeight: 600,
                          fontSize: '0.7rem',
                          height: 24,
                        }}
                      />
                      <StatusChip status={idea.status} />
                    </Stack>

                    <Typography variant="subtitle2" fontWeight={600} mb={0.5} sx={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}>
                      {idea.title}
                    </Typography>

                    <Typography variant="caption" color="text.secondary" sx={{
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      mb: 2,
                    }}>
                      {idea.description}
                    </Typography>

                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Avatar sx={{ width: 24, height: 24, fontSize: '0.65rem', bgcolor: idea.departmentColor }}>
                          {idea.author.charAt(0)}
                        </Avatar>
                        <Typography variant="caption" color="text.secondary">{idea.author}</Typography>
                      </Stack>
                      {idea.estimatedSavings > 0 && (
                        <Typography variant="caption" fontWeight={700} color="success.main">
                          ${idea.estimatedSavings.toLocaleString()}/yr
                        </Typography>
                      )}
                    </Stack>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* ── Pagination ───────────────────────────────────── */}
      {totalPages > 1 && (
        <Stack alignItems="center" mt={4}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(_, p) => setPage(p)}
            color="primary"
            shape="rounded"
          />
        </Stack>
      )}
    </Box>
  );
}
