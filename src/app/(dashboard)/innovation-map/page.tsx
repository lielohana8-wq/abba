'use client';

import { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Stack, Chip, Tooltip,
  alpha, useTheme,
} from '@mui/material';
import { PageHeader, SectionCard } from '@/components/ui';

interface MapArea {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  ideaCount: number;
  savings: number;
  heatLevel: number;
}

const mapAreas: MapArea[] = [
  { id: '1', name: 'Production Floor', x: 5, y: 5, width: 45, height: 40, ideaCount: 42, savings: 128000, heatLevel: 90 },
  { id: '2', name: 'Warehouse', x: 55, y: 5, width: 40, height: 25, ideaCount: 28, savings: 64000, heatLevel: 65 },
  { id: '3', name: 'Packaging', x: 55, y: 35, width: 40, height: 25, ideaCount: 18, savings: 38000, heatLevel: 45 },
  { id: '4', name: 'Maintenance', x: 5, y: 50, width: 25, height: 25, ideaCount: 15, savings: 52000, heatLevel: 55 },
  { id: '5', name: 'Quality Lab', x: 35, y: 50, width: 25, height: 25, ideaCount: 12, savings: 24000, heatLevel: 35 },
  { id: '6', name: 'Loading Dock', x: 5, y: 80, width: 30, height: 15, ideaCount: 5, savings: 8000, heatLevel: 15 },
  { id: '7', name: 'Admin Office', x: 65, y: 65, width: 30, height: 15, ideaCount: 3, savings: 5000, heatLevel: 10 },
];

function getHeatColor(level: number): string {
  if (level >= 80) return '#DC2626';
  if (level >= 60) return '#F59E0B';
  if (level >= 40) return '#F97316';
  if (level >= 20) return '#22C55E';
  return '#94A3B8';
}

export default function InnovationMapPage() {
  const theme = useTheme();
  const [selectedArea, setSelectedArea] = useState<MapArea | null>(null);

  return (
    <Box>
      <PageHeader
        title="Innovation Map"
        subtitle="Interactive heatmap of innovation activity across your factory"
      />

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{
                position: 'relative',
                width: '100%',
                paddingBottom: '60%',
                bgcolor: alpha(theme.palette.text.primary, 0.02),
                borderRadius: 3,
                border: `2px solid ${theme.palette.divider}`,
                overflow: 'hidden',
              }}>
                {mapAreas.map((area) => (
                  <Tooltip
                    key={area.id}
                    title={
                      <Box sx={{ p: 0.5 }}>
                        <Typography variant="subtitle2" fontWeight={700}>{area.name}</Typography>
                        <Typography variant="caption">Ideas: {area.ideaCount}</Typography><br />
                        <Typography variant="caption">Savings: ${area.savings.toLocaleString()}</Typography>
                      </Box>
                    }
                  >
                    <Box
                      onClick={() => setSelectedArea(area)}
                      sx={{
                        position: 'absolute',
                        left: `${area.x}%`,
                        top: `${area.y}%`,
                        width: `${area.width}%`,
                        height: `${area.height}%`,
                        bgcolor: alpha(getHeatColor(area.heatLevel), 0.25),
                        border: `2px solid ${alpha(getHeatColor(area.heatLevel), 0.6)}`,
                        borderRadius: 2,
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s',
                        '&:hover': {
                          bgcolor: alpha(getHeatColor(area.heatLevel), 0.4),
                          transform: 'scale(1.02)',
                          zIndex: 10,
                        },
                        ...(selectedArea?.id === area.id && {
                          boxShadow: `0 0 0 3px ${getHeatColor(area.heatLevel)}`,
                        }),
                      }}
                    >
                      <Typography variant="caption" fontWeight={700} sx={{ color: theme.palette.text.primary }}>
                        {area.name}
                      </Typography>
                      <Chip
                        label={`${area.ideaCount} ideas`}
                        size="small"
                        sx={{
                          mt: 0.5,
                          height: 20,
                          fontSize: '0.65rem',
                          fontWeight: 700,
                          bgcolor: alpha(getHeatColor(area.heatLevel), 0.2),
                          color: getHeatColor(area.heatLevel),
                        }}
                      />
                    </Box>
                  </Tooltip>
                ))}
              </Box>

              {/* Legend */}
              <Stack direction="row" spacing={2} mt={2} justifyContent="center">
                {[
                  { label: 'Low', color: '#94A3B8' },
                  { label: 'Medium', color: '#22C55E' },
                  { label: 'High', color: '#F59E0B' },
                  { label: 'Critical', color: '#DC2626' },
                ].map((item) => (
                  <Stack key={item.label} direction="row" alignItems="center" spacing={0.5}>
                    <Box sx={{ width: 12, height: 12, borderRadius: 1, bgcolor: item.color }} />
                    <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Details Panel */}
        <Grid item xs={12} md={4}>
          <Stack spacing={2.5}>
            <SectionCard title="Area Rankings">
              <Stack spacing={1.5}>
                {[...mapAreas]
                  .sort((a, b) => b.ideaCount - a.ideaCount)
                  .map((area, i) => (
                    <Stack
                      key={area.id}
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      sx={{
                        p: 1.5,
                        borderRadius: 2,
                        cursor: 'pointer',
                        bgcolor: selectedArea?.id === area.id ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
                        '&:hover': { bgcolor: alpha(theme.palette.primary.main, 0.04) },
                      }}
                      onClick={() => setSelectedArea(area)}
                    >
                      <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Typography variant="caption" fontWeight={700} color="text.secondary">
                          #{i + 1}
                        </Typography>
                        <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: getHeatColor(area.heatLevel) }} />
                        <Typography variant="body2" fontWeight={600}>{area.name}</Typography>
                      </Stack>
                      <Typography variant="caption" fontWeight={600}>{area.ideaCount} ideas</Typography>
                    </Stack>
                  ))}
              </Stack>
            </SectionCard>

            {selectedArea && (
              <SectionCard title={selectedArea.name}>
                <Stack spacing={1.5}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Ideas</Typography>
                    <Typography variant="body2" fontWeight={700}>{selectedArea.ideaCount}</Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Total Savings</Typography>
                    <Typography variant="body2" fontWeight={700} color="success.main">
                      ${selectedArea.savings.toLocaleString()}
                    </Typography>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Heat Level</Typography>
                    <Chip
                      label={`${selectedArea.heatLevel}%`}
                      size="small"
                      sx={{
                        bgcolor: alpha(getHeatColor(selectedArea.heatLevel), 0.15),
                        color: getHeatColor(selectedArea.heatLevel),
                        fontWeight: 700,
                      }}
                    />
                  </Stack>
                </Stack>
              </SectionCard>
            )}
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
