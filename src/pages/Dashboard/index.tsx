// src/pages/Dashboard.tsx

import { useCallback, useMemo } from 'react';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useDashboardCustomization } from '@/features/dashboard/hooks/useDashboardCustomization';
import { useRealtimeDashboard } from '@/features/dashboard/hooks/useRealtimeDashboard';
import { exportToCSV } from '@/utils/export';

const crmMetrics = [
  {
    label: 'Total Revenue',
    value: '$284.6K',
    change: '+18.2% vs last month',
    tone: '#0ea5e9',
    icon: '💰',
  },
  {
    label: 'Qualified Leads',
    value: '1,248',
    change: '+12.4% this week',
    tone: '#10b981',
    icon: '👥',
  },
  {
    label: 'Pipeline Value',
    value: '$1.42M',
    change: '+8 active proposals',
    tone: '#8b5cf6',
    icon: '📈',
  },
  {
    label: 'Conversion Rate',
    value: '34.8%',
    change: '+4.1% improvement',
    tone: '#f59e0b',
    icon: '🎯',
  },
];

const salesTrend = [
  { month: 'Jan', revenue: 52000, deals: 18 },
  { month: 'Feb', revenue: 64000, deals: 23 },
  { month: 'Mar', revenue: 58000, deals: 21 },
  { month: 'Apr', revenue: 76000, deals: 28 },
  { month: 'May', revenue: 91000, deals: 33 },
  { month: 'Jun', revenue: 105000, deals: 38 },
  { month: 'Jul', revenue: 126000, deals: 44 },
];

const leadSources = [
  { name: 'Website', value: 38, color: '#0ea5e9' },
  { name: 'Referral', value: 26, color: '#10b981' },
  { name: 'Social', value: 18, color: '#8b5cf6' },
  { name: 'Email', value: 12, color: '#f59e0b' },
  { name: 'Events', value: 6, color: '#ef4444' },
];

const pipelineStages = [
  { stage: 'New Leads', deals: 148, value: 186000, progress: 82, color: '#0ea5e9' },
  { stage: 'Contacted', deals: 92, value: 268000, progress: 64, color: '#10b981' },
  { stage: 'Proposal', deals: 41, value: 412000, progress: 48, color: '#8b5cf6' },
  { stage: 'Negotiation', deals: 24, value: 358000, progress: 36, color: '#f59e0b' },
  { stage: 'Closed Won', deals: 18, value: 196000, progress: 28, color: '#22c55e' },
];

const opportunities = [
  {
    company: 'Acme Corporation',
    owner: 'Sarah Lee',
    value: '$82,000',
    stage: 'Proposal',
    probability: '72%',
  },
  {
    company: 'Northstar Retail',
    owner: 'David Kim',
    value: '$64,500',
    stage: 'Negotiation',
    probability: '81%',
  },
  {
    company: 'BluePeak Systems',
    owner: 'Maya Chen',
    value: '$48,300',
    stage: 'Qualified',
    probability: '58%',
  },
  {
    company: 'Vertex Finance',
    owner: 'Omar Khan',
    value: '$91,200',
    stage: 'Discovery',
    probability: '46%',
  },
];

const activities = [
  'Sarah scheduled a demo with Acme Corporation',
  'New lead captured from pricing page: CloudNova',
  'Proposal sent to Northstar Retail',
  'Follow-up call completed with BluePeak Systems',
];

const tasks = [
  { title: 'Call high-value leads', count: 12, color: '#0ea5e9' },
  { title: 'Send renewal reminders', count: 8, color: '#10b981' },
  { title: 'Review stalled deals', count: 5, color: '#f59e0b' },
];

const widgetIds = ['metrics', 'sales-performance', 'lead-sources', 'pipeline', 'opportunities'];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
};

export const Dashboard = () => {
  const { filters, selectedPeriod, visibleWidgets, changePeriod, updateSearch, toggleWidget } =
    useDashboardCustomization();
  const { liveMetrics, isConnected } = useRealtimeDashboard();

  const filteredOpportunities = useMemo(() => {
    const search = filters.search.trim().toLowerCase();

    if (!search) {
      return opportunities;
    }

    return opportunities.filter((opportunity) => {
      const searchableText = `${opportunity.company} ${opportunity.owner} ${opportunity.stage}`;
      return searchableText.toLowerCase().includes(search);
    });
  }, [filters.search]);

  const totalPipelineValue = useMemo(() => {
    return pipelineStages.reduce((total, stage) => total + stage.value, 0);
  }, []);

  const handleAddLead = useCallback(() => {
    updateSearch('');
    changePeriod('30d');
  }, [changePeriod, updateSearch]);

  const handleExport = useCallback(() => {
    exportToCSV(filteredOpportunities, 'crm-opportunities.csv');
  }, [filteredOpportunities]);

  return (
    <Box
      sx={{
        minHeight: '100%',
        p: { xs: 2, md: 3 },
        background: 'linear-gradient(135deg, #eef7ff 0%, #f8fafc 48%, #ecfeff 100%)',
      }}
    >
      <Stack spacing={3}>
        <Card
          sx={{
            overflow: 'hidden',
            borderRadius: 4,
            color: '#ffffff',
            background: 'linear-gradient(135deg, #075985 0%, #0789a3 48%, #0f766e 100%)',
            boxShadow: '0 24px 70px rgba(8, 145, 178, 0.28)',
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={2}
              alignItems={{ xs: 'flex-start', md: 'center' }}
              justifyContent="space-between"
            >
              <Box>
                <Typography
                  sx={{
                    mb: 1,
                    color: '#cffafe',
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                  }}
                >
                  Customer Relationship Management
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 800, lineHeight: 1.1 }}>
                  CRM Dashboard
                </Typography>
                <Typography sx={{ mt: 1.5, maxWidth: 680, color: '#dff7ff' }}>
                  Monitor sales performance, lead sources, pipeline health, customer activity, and
                  top opportunities from one central workspace.
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mt: 2 }}>
                  <Chip
                    label={`Period: ${selectedPeriod}`}
                    size="small"
                    sx={{ bgcolor: '#ffffff24', color: '#ffffff', fontWeight: 700 }}
                  />
                  <Chip
                    label={`Live ${isConnected ? 'connected' : 'offline'}`}
                    size="small"
                    sx={{ bgcolor: '#ffffff24', color: '#ffffff', fontWeight: 700 }}
                  />
                  <Chip
                    label={`Pipeline ${formatCurrency(totalPipelineValue)}`}
                    size="small"
                    sx={{ bgcolor: '#ffffff24', color: '#ffffff', fontWeight: 700 }}
                  />
                  <Chip
                    label={`Live sales ${formatCurrency(liveMetrics.sales)}`}
                    size="small"
                    sx={{ bgcolor: '#ffffff24', color: '#ffffff', fontWeight: 700 }}
                  />
                </Stack>
              </Box>

              <Stack direction="row" spacing={1.5}>
                <Button
                  variant="contained"
                  onClick={handleAddLead}
                  sx={{ bgcolor: '#ffffff', color: '#075985' }}
                >
                  Add Lead
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleExport}
                  sx={{ borderColor: '#cffafe', color: '#ffffff' }}
                >
                  Export
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 4, boxShadow: '0 12px 32px #0f172a12' }}>
          <CardContent>
            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={2}
              alignItems={{ xs: 'flex-start', md: 'center' }}
              justifyContent="space-between"
            >
              <Box>
                <Typography variant="h6" fontWeight={800}>
                  Dashboard Customization
                </Typography>
                <Typography color="text.secondary" fontSize="0.9rem">
                  Toggle CRM widgets and filter opportunities for a personalized workspace.
                </Typography>
              </Box>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                {widgetIds.map((widget) => (
                  <Chip
                    key={widget}
                    label={widget}
                    onClick={() => toggleWidget(widget)}
                    color={visibleWidgets.includes(widget) ? 'primary' : 'default'}
                    variant={visibleWidgets.includes(widget) ? 'filled' : 'outlined'}
                    sx={{ fontWeight: 700 }}
                  />
                ))}
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        {visibleWidgets.includes('metrics') && (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 2,
            }}
          >
            {crmMetrics.map((metric) => (
              <Card key={metric.label} sx={{ borderRadius: 4, boxShadow: '0 12px 32px #0f172a12' }}>
                <CardContent>
                  <Stack
                    direction="row"
                    spacing={2}
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Box>
                      <Typography color="text.secondary" fontSize="0.85rem" fontWeight={700}>
                        {metric.label}
                      </Typography>
                      <Typography variant="h4" sx={{ mt: 0.75, fontWeight: 800 }}>
                        {metric.value}
                      </Typography>
                    </Box>
                    <Avatar
                      sx={{ bgcolor: `${metric.tone}1f`, color: metric.tone, fontSize: '1.5rem' }}
                    >
                      {metric.icon}
                    </Avatar>
                  </Stack>
                  <Chip
                    label={metric.change}
                    size="small"
                    sx={{ mt: 2, bgcolor: `${metric.tone}18`, color: metric.tone, fontWeight: 700 }}
                  />
                </CardContent>
              </Card>
            ))}
          </Box>
        )}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
            gap: 2,
          }}
        >
          {visibleWidgets.includes('sales-performance') && (
            <Card sx={{ borderRadius: 4, boxShadow: '0 12px 32px #0f172a12' }}>
              <CardContent>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={1}
                  alignItems={{ xs: 'flex-start', sm: 'center' }}
                  justifyContent="space-between"
                  sx={{ mb: 2 }}
                >
                  <Box>
                    <Typography variant="h6" fontWeight={800}>
                      Sales Performance
                    </Typography>
                    <Typography color="text.secondary" fontSize="0.9rem">
                      Revenue and won deals over the last 7 months
                    </Typography>
                  </Box>
                  <Chip label="Live" color="success" size="small" />
                </Stack>

                <Box sx={{ height: 320 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={salesTrend}
                      margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.35} />
                          <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0.02} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" tickLine={false} axisLine={false} />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value: number) => `$${value / 1000}k`}
                      />
                      <Tooltip formatter={(value: number) => formatCurrency(value)} />
                      <Area
                        type="monotone"
                        dataKey="revenue"
                        stroke="#0ea5e9"
                        strokeWidth={3}
                        fill="url(#revenueGradient)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          )}

          {visibleWidgets.includes('lead-sources') && (
            <Card sx={{ borderRadius: 4, boxShadow: '0 12px 32px #0f172a12' }}>
              <CardContent>
                <Typography variant="h6" fontWeight={800}>
                  Lead Sources
                </Typography>
                <Typography color="text.secondary" fontSize="0.9rem" sx={{ mb: 2 }}>
                  Where new opportunities are coming from
                </Typography>

                <Box sx={{ height: 245 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={leadSources}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={58}
                        outerRadius={90}
                      >
                        {leadSources.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value: number) => `${value}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>

                <Stack spacing={1}>
                  {leadSources.map((source) => (
                    <Stack
                      key={source.name}
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                    >
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box
                          sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: source.color }}
                        />
                        <Typography fontSize="0.9rem">{source.name}</Typography>
                      </Stack>
                      <Typography fontWeight={800}>{source.value}%</Typography>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          )}
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', xl: '1.3fr 1fr' },
            gap: 2,
          }}
        >
          {visibleWidgets.includes('pipeline') && (
            <Card sx={{ borderRadius: 4, boxShadow: '0 12px 32px #0f172a12' }}>
              <CardContent>
                <Typography variant="h6" fontWeight={800}>
                  Sales Pipeline
                </Typography>
                <Typography color="text.secondary" fontSize="0.9rem" sx={{ mb: 2 }}>
                  Deals by stage and weighted pipeline value
                </Typography>

                <Stack spacing={2}>
                  {pipelineStages.map((stage) => (
                    <Box key={stage.stage}>
                      <Stack
                        direction="row"
                        alignItems="center"
                        justifyContent="space-between"
                        sx={{ mb: 0.75 }}
                      >
                        <Box>
                          <Typography fontWeight={800}>{stage.stage}</Typography>
                          <Typography color="text.secondary" fontSize="0.85rem">
                            {stage.deals} deals • {formatCurrency(stage.value)}
                          </Typography>
                        </Box>
                        <Typography fontWeight={800} color={stage.color}>
                          {stage.progress}%
                        </Typography>
                      </Stack>
                      <LinearProgress
                        variant="determinate"
                        value={stage.progress}
                        sx={{
                          height: 9,
                          borderRadius: 999,
                          bgcolor: '#e2e8f0',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 999,
                            bgcolor: stage.color,
                          },
                        }}
                      />
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          )}

          <Card sx={{ borderRadius: 4, boxShadow: '0 12px 32px #0f172a12' }}>
            <CardContent>
              <Typography variant="h6" fontWeight={800}>
                Deal Velocity
              </Typography>
              <Typography color="text.secondary" fontSize="0.9rem" sx={{ mb: 2 }}>
                Monthly closed deals
              </Typography>

              <Box sx={{ height: 250 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={salesTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="month" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} />
                    <Tooltip />
                    <Bar dataKey="deals" fill="#10b981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', xl: '2fr 1fr' },
            gap: 2,
          }}
        >
          {visibleWidgets.includes('opportunities') && (
            <Card sx={{ borderRadius: 4, boxShadow: '0 12px 32px #0f172a12' }}>
              <CardContent>
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2}
                  alignItems={{ xs: 'stretch', sm: 'center' }}
                  justifyContent="space-between"
                  sx={{ mb: 2 }}
                >
                  <Typography variant="h6" fontWeight={800}>
                    Top Opportunities
                  </Typography>
                  <TextField
                    size="small"
                    label="Search opportunities"
                    value={filters.search}
                    onChange={(event) => updateSearch(event.target.value)}
                  />
                </Stack>

                <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 3 }}>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: '#f8fafc' }}>
                        <TableCell>Company</TableCell>
                        <TableCell>Owner</TableCell>
                        <TableCell>Value</TableCell>
                        <TableCell>Stage</TableCell>
                        <TableCell align="right">Probability</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredOpportunities.map((opportunity) => (
                        <TableRow key={opportunity.company} hover>
                          <TableCell sx={{ fontWeight: 800 }}>{opportunity.company}</TableCell>
                          <TableCell>{opportunity.owner}</TableCell>
                          <TableCell>{opportunity.value}</TableCell>
                          <TableCell>
                            <Chip label={opportunity.stage} size="small" sx={{ fontWeight: 700 }} />
                          </TableCell>
                          <TableCell align="right" sx={{ fontWeight: 800 }}>
                            {opportunity.probability}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          )}

          <Stack spacing={2}>
            <Card sx={{ borderRadius: 4, boxShadow: '0 12px 32px #0f172a12' }}>
              <CardContent>
                <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
                  Recent Activity
                </Typography>
                <Stack spacing={1.5}>
                  {activities.map((activity) => (
                    <Stack key={activity} direction="row" spacing={1.25} alignItems="flex-start">
                      <Avatar sx={{ width: 28, height: 28, bgcolor: '#e0f2fe', color: '#0284c7' }}>
                        •
                      </Avatar>
                      <Typography fontSize="0.9rem">{activity}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 4, boxShadow: '0 12px 32px #0f172a12' }}>
              <CardContent>
                <Typography variant="h6" fontWeight={800} sx={{ mb: 2 }}>
                  Today&apos;s Tasks
                </Typography>
                <Stack spacing={1.5}>
                  {tasks.map((task) => (
                    <Box key={task.title}>
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography fontWeight={700}>{task.title}</Typography>
                        <Chip
                          label={task.count}
                          size="small"
                          sx={{ bgcolor: `${task.color}1f`, color: task.color }}
                        />
                      </Stack>
                      <Divider sx={{ mt: 1.5 }} />
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Box>
      </Stack>
    </Box>
  );
};

export default Dashboard;
