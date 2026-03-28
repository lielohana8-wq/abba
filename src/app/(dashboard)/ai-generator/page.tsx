'use client';

import { useState } from 'react';
import {
  Box, Grid, Card, CardContent, Typography, Stack, TextField, Button,
  FormControl, InputLabel, Select, MenuItem, Chip, CircularProgress,
  alpha, useTheme, Fade,
} from '@mui/material';
import {
  AutoAwesome, TrendingUp, Lightbulb, Speed, Psychology, ArrowForward,
} from '@mui/icons-material';
import { PageHeader, SectionCard, TooltipHelp } from '@/components/ui';

interface Suggestion {
  id: string;
  title: string;
  description: string;
  category: string;
  confidence: number;
  impact: string;
}

const mockSuggestions: Suggestion[] = [
  {
    id: '1',
    title: 'Install vibration monitoring sensors',
    description: 'Deploy wireless vibration sensors on critical machinery to detect early signs of wear and predict failures before they cause downtime.',
    category: 'improvement',
    confidence: 92,
    impact: 'high',
  },
  {
    id: '2',
    title: 'Implement predictive maintenance scheduling',
    description: 'Use machine learning on historical maintenance data to optimize scheduling, reducing unplanned stops by up to 35%.',
    category: 'optimization',
    confidence: 87,
    impact: 'high',
  },
  {
    id: '3',
    title: 'Automated lubrication system',
    description: 'Install centralized auto-lubrication for conveyor bearings, eliminating manual greasing and reducing friction-related failures.',
    category: 'efficiency',
    confidence: 78,
    impact: 'medium',
  },
];

const CATEGORY_CONFIG: Record<string, { color: string; icon: React.ReactNode; label: string }> = {
  improvement: { color: '#3B82F6', icon: <Lightbulb />, label: 'Improvement' },
  optimization: { color: '#8B5CF6', icon: <Speed />, label: 'Optimization' },
  efficiency: { color: '#10B981', icon: <TrendingUp />, label: 'Efficiency' },
};

export default function AIGeneratorPage() {
  const theme = useTheme();
  const [problem, setProblem] = useState('');
  const [department, setDepartment] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);

  const handleGenerate = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2500));
    setSuggestions(mockSuggestions);
    setLoading(false);
  };

  return (
    <Box>
      <PageHeader
        title="AI Idea Generator"
        subtitle="Describe a problem and let AI suggest improvement ideas"
      />

      <Grid container spacing={3}>
        {/* Input */}
        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3.5 }}>
              <Stack spacing={3}>
                <Stack direction="row" alignItems="center" spacing={1}>
                  <Box sx={{ p: 1, borderRadius: 2, bgcolor: alpha(theme.palette.secondary.main, 0.1) }}>
                    <Psychology sx={{ color: theme.palette.secondary.main }} />
                  </Box>
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700}>Describe Your Problem</Typography>
                    <Typography variant="caption" color="text.secondary">
                      Be specific about the area and impact
                    </Typography>
                  </Box>
                </Stack>

                <FormControl fullWidth size="small">
                  <InputLabel>Department</InputLabel>
                  <Select value={department} label="Department" onChange={(e) => setDepartment(e.target.value)}>
                    {['Production', 'Warehouse', 'Packaging', 'Maintenance', 'Quality'].map((d) => (
                      <MenuItem key={d} value={d}>{d}</MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  fullWidth
                  multiline
                  rows={6}
                  placeholder="e.g., We're experiencing frequent conveyor belt stoppages during the night shift, causing 2-3 hours of downtime per week…"
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                />

                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  startIcon={loading ? <CircularProgress size={18} color="inherit" /> : <AutoAwesome />}
                  onClick={handleGenerate}
                  disabled={!problem || !department || loading}
                  sx={{ py: 1.5 }}
                >
                  {loading ? 'Generating Ideas…' : 'Generate Ideas'}
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        {/* Results */}
        <Grid item xs={12} md={7}>
          {suggestions.length === 0 && !loading ? (
            <Card sx={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Stack alignItems="center" spacing={2} sx={{ py: 8, px: 4 }}>
                <Box sx={{ p: 3, borderRadius: '50%', bgcolor: alpha(theme.palette.secondary.main, 0.08) }}>
                  <AutoAwesome sx={{ fontSize: 48, color: theme.palette.secondary.main }} />
                </Box>
                <Typography variant="h6" fontWeight={600}>AI-Powered Suggestions</Typography>
                <Typography variant="body2" color="text.secondary" textAlign="center" maxWidth={380}>
                  Describe a problem your factory is facing, and our AI will suggest targeted improvement ideas with confidence scores and impact levels.
                </Typography>
              </Stack>
            </Card>
          ) : (
            <Stack spacing={2}>
              {loading && (
                <Card sx={{ py: 8 }}>
                  <Stack alignItems="center" spacing={2}>
                    <CircularProgress size={48} />
                    <Typography variant="body1" color="text.secondary">
                      Analyzing your problem and generating ideas…
                    </Typography>
                  </Stack>
                </Card>
              )}

              {suggestions.map((s, i) => (
                <Fade in key={s.id} timeout={300 + i * 200}>
                  <Card sx={{
                    '&:hover': { borderColor: theme.palette.primary.main, transform: 'translateY(-1px)' },
                    transition: 'all 0.2s',
                  }}>
                    <CardContent sx={{ p: 3 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1.5}>
                        <Stack direction="row" spacing={1}>
                          <Chip
                            icon={CATEGORY_CONFIG[s.category]?.icon as React.ReactElement}
                            label={CATEGORY_CONFIG[s.category]?.label}
                            size="small"
                            sx={{
                              bgcolor: alpha(CATEGORY_CONFIG[s.category]?.color ?? '#888', 0.1),
                              color: CATEGORY_CONFIG[s.category]?.color,
                              fontWeight: 600,
                              '& .MuiChip-icon': { color: 'inherit' },
                            }}
                          />
                          <Chip
                            label={`${s.impact} impact`}
                            size="small"
                            sx={{
                              bgcolor: s.impact === 'high' ? alpha('#10B981', 0.1) : alpha('#F59E0B', 0.1),
                              color: s.impact === 'high' ? '#059669' : '#B45309',
                              fontWeight: 600,
                              textTransform: 'capitalize',
                            }}
                          />
                        </Stack>
                        <Chip
                          label={`${s.confidence}% match`}
                          size="small"
                          sx={{ fontWeight: 700, bgcolor: alpha(theme.palette.primary.main, 0.1), color: theme.palette.primary.main }}
                        />
                      </Stack>

                      <Typography variant="subtitle1" fontWeight={700} mb={0.5}>{s.title}</Typography>
                      <Typography variant="body2" color="text.secondary" mb={2}>{s.description}</Typography>

                      <Stack direction="row" spacing={1.5}>
                        <Button variant="contained" size="small" endIcon={<ArrowForward />}>
                          Use This Idea
                        </Button>
                        <Button variant="outlined" size="small">Refine</Button>
                      </Stack>
                    </CardContent>
                  </Card>
                </Fade>
              ))}
            </Stack>
          )}
        </Grid>
      </Grid>
    </Box>
  );
}
