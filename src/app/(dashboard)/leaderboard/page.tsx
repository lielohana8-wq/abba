'use client';

import {
  Box, Card, CardContent, Typography, Stack, Avatar, Chip,
  LinearProgress, ToggleButtonGroup, ToggleButton,
  alpha, useTheme,
} from '@mui/material';
import { EmojiEvents, Whatshot, Star, TrendingUp } from '@mui/icons-material';
import { PageHeader, SectionCard } from '@/components/ui';
import { useState } from 'react';

const leaderboardData = [
  { rank: 1, name: 'David Martinez', dept: 'Production', ideas: 14, approved: 12, savings: 28400, avatar: 'DM' },
  { rank: 2, name: 'Sarah Kim', dept: 'Warehouse', ideas: 11, approved: 9, savings: 22100, avatar: 'SK' },
  { rank: 3, name: 'Mike Rodriguez', dept: 'Packaging', ideas: 9, approved: 7, savings: 18600, avatar: 'MR' },
  { rank: 4, name: 'Lisa Thompson', dept: 'Maintenance', ideas: 8, approved: 7, savings: 16200, avatar: 'LT' },
  { rank: 5, name: 'John Park', dept: 'Quality', ideas: 7, approved: 5, savings: 12800, avatar: 'JP' },
  { rank: 6, name: 'Anna Chen', dept: 'Production', ideas: 6, approved: 5, savings: 11500, avatar: 'AC' },
  { rank: 7, name: 'Tom Williams', dept: 'Warehouse', ideas: 5, approved: 4, savings: 9200, avatar: 'TW' },
  { rank: 8, name: 'Emily Davis', dept: 'Quality', ideas: 5, approved: 3, savings: 7800, avatar: 'ED' },
];

const MEDAL_COLORS = ['#F59E0B', '#94A3B8', '#CD7F32'];

export default function LeaderboardPage() {
  const theme = useTheme();
  const [sortBy, setSortBy] = useState<'savings' | 'ideas' | 'approved'>('savings');

  const sorted = [...leaderboardData].sort((a, b) => b[sortBy] - a[sortBy]);
  const maxValue = Math.max(...sorted.map((e) => e[sortBy]));

  return (
    <Box data-tour="leaderboard">
      <PageHeader title="Innovation Leaderboard" subtitle="Top innovators ranked by impact" />

      {/* Top 3 Podium */}
      <Stack direction="row" spacing={3} justifyContent="center" mb={4} sx={{ px: 4 }}>
        {[sorted[1], sorted[0], sorted[2]].map((person, i) => {
          const actualIndex = i === 1 ? 0 : i === 0 ? 1 : 2;
          return (
            <Card key={person.name} sx={{
              flex: 1,
              maxWidth: 240,
              textAlign: 'center',
              transform: i === 1 ? 'scale(1.05)' : 'none',
              border: i === 1 ? `2px solid ${MEDAL_COLORS[0]}` : undefined,
              boxShadow: i === 1 ? `0 8px 32px ${alpha(MEDAL_COLORS[0], 0.2)}` : undefined,
            }}>
              <CardContent sx={{ py: 3 }}>
                <Box sx={{ position: 'relative', display: 'inline-block', mb: 1.5 }}>
                  <Avatar sx={{
                    width: i === 1 ? 72 : 60,
                    height: i === 1 ? 72 : 60,
                    bgcolor: MEDAL_COLORS[actualIndex],
                    fontSize: i === 1 ? '1.3rem' : '1.1rem',
                    fontWeight: 700,
                  }}>
                    {person.avatar}
                  </Avatar>
                  <Box sx={{
                    position: 'absolute',
                    bottom: -6,
                    right: -6,
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    bgcolor: MEDAL_COLORS[actualIndex],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid white',
                  }}>
                    <Typography variant="caption" sx={{ color: '#fff', fontWeight: 800, fontSize: '0.65rem' }}>
                      {actualIndex + 1}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="subtitle2" fontWeight={700}>{person.name}</Typography>
                <Typography variant="caption" color="text.secondary">{person.dept}</Typography>
                <Typography variant="h5" fontWeight={800} color="success.main" mt={1}>
                  ${person.savings.toLocaleString()}
                </Typography>
                <Typography variant="caption" color="text.secondary">estimated savings</Typography>
                <Stack direction="row" justifyContent="center" spacing={1} mt={1.5}>
                  <Chip icon={<Whatshot sx={{ fontSize: 14 }} />} label={`${person.ideas} ideas`} size="small" />
                  <Chip icon={<Star sx={{ fontSize: 14 }} />} label={`${person.approved} approved`} size="small" />
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Stack>

      {/* Full List */}
      <SectionCard
        title="Full Rankings"
        action={
          <ToggleButtonGroup value={sortBy} exclusive onChange={(_, v) => v && setSortBy(v)} size="small">
            <ToggleButton value="savings">Savings</ToggleButton>
            <ToggleButton value="ideas">Ideas</ToggleButton>
            <ToggleButton value="approved">Approved</ToggleButton>
          </ToggleButtonGroup>
        }
      >
        <Stack spacing={1}>
          {sorted.map((person, i) => (
            <Stack
              key={person.name}
              direction="row"
              alignItems="center"
              spacing={2}
              sx={{
                p: 2,
                borderRadius: 2,
                '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.04) },
              }}
            >
              <Typography variant="subtitle2" fontWeight={700} color="text.secondary" sx={{ width: 32, textAlign: 'center' }}>
                {i < 3 ? <EmojiEvents sx={{ color: MEDAL_COLORS[i], fontSize: 22 }} /> : `#${i + 1}`}
              </Typography>
              <Avatar sx={{ width: 38, height: 38, bgcolor: i < 3 ? MEDAL_COLORS[i] : theme.palette.primary.main, fontSize: '0.8rem', fontWeight: 600 }}>
                {person.avatar}
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="body2" fontWeight={600}>{person.name}</Typography>
                <Typography variant="caption" color="text.secondary">{person.dept}</Typography>
              </Box>
              <Box sx={{ width: 200 }}>
                <LinearProgress
                  variant="determinate"
                  value={(person[sortBy] / maxValue) * 100}
                  sx={{ height: 6, borderRadius: 3, bgcolor: alpha(theme.palette.primary.main, 0.08) }}
                />
              </Box>
              <Stack alignItems="flex-end" sx={{ minWidth: 90 }}>
                <Typography variant="body2" fontWeight={700}>
                  {sortBy === 'savings' ? `$${person[sortBy].toLocaleString()}` : person[sortBy]}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {sortBy === 'savings' ? 'saved' : sortBy}
                </Typography>
              </Stack>
            </Stack>
          ))}
        </Stack>
      </SectionCard>
    </Box>
  );
}
