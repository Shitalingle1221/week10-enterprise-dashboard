import { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from '@mui/material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp as TrendingUpIcon,
  Download as DownloadIcon,
  MoreVert as MoreVertIcon,
} from '@mui/icons-material';

const lineChartData = [
  { month: 'Jan', users: 4000, revenue: 2400, engagement: 2210 },
  { month: 'Feb', users: 3000, revenue: 1398, engagement: 2290 },
  { month: 'Mar', users: 2000, revenue: 9800, engagement: 2000 },
  { month: 'Apr', users: 2780, revenue: 3908, engagement: 2108 },
  { month: 'May', users: 1890, revenue: 4800, engagement: 2176 },
  { month: 'Jun', users: 2390, revenue: 3800, engagement: 2500 },
  { month: 'Jul', users: 3490, revenue: 4300, engagement: 2100 },
];

const pieChartData = [
  { name: 'Desktop', value: 45 },
  { name: 'Mobile', value: 35 },
  { name: 'Tablet', value: 20 },
];

const barChartData = [
  { category: 'Product A', sales: 4000, profit: 2400 },
  { category: 'Product B', sales: 3000, profit: 1398 },
  { category: 'Product C', sales: 2000, profit: 9800 },
  { category: 'Product D', sales: 2780, profit: 3908 },
  { category: 'Product E', sales: 1890, profit: 4800 },
];

const tableData = [
  {
    id: 1,
    metric: 'Total Revenue',
    value: '$128,430',
    change: '+12.5%',
    trend: 'up',
  },
  {
    id: 2,
    metric: 'Active Users',
    value: '24,531',
    change: '+8.2%',
    trend: 'up',
  },
  {
    id: 3,
    metric: 'Conversion Rate',
    value: '3.24%',
    change: '-2.1%',
    trend: 'down',
  },
  {
    id: 4,
    metric: 'Avg Session Duration',
    value: '5m 42s',
    change: '+15.3%',
    trend: 'up',
  },
  {
    id: 5,
    metric: 'Bounce Rate',
    value: '42.5%',
    change: '-5.8%',
    trend: 'down',
  },
  {
    id: 6,
    metric: 'Page Views',
    value: '1,245,890',
    change: '+18.2%',
    trend: 'up',
  },
];

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899'];

export const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d');

  const handleExport = () => {
    alert('Exporting analytics data...');
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
            Analytics Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Comprehensive insights into your business performance
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <FormControl sx={{ minWidth: 120 }}>
            <InputLabel>Time Range</InputLabel>
            <Select
              value={timeRange}
              label="Time Range"
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <MenuItem value="7d">Last 7 days</MenuItem>
              <MenuItem value="30d">Last 30 days</MenuItem>
              <MenuItem value="90d">Last 90 days</MenuItem>
              <MenuItem value="1y">Last year</MenuItem>
            </Select>
          </FormControl>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={handleExport}
          >
            Export
          </Button>
        </Box>
      </Box>

      {/* Key Metrics Grid */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Revenue
              </Typography>
              <Typography variant="h5">$128,430</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                <TrendingUpIcon sx={{ fontSize: 18, color: '#10b981' }} />
                <Typography variant="body2" color="success.main">
                  +12.5% vs last period
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Active Users
              </Typography>
              <Typography variant="h5">24,531</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                <TrendingUpIcon sx={{ fontSize: 18, color: '#10b981' }} />
                <Typography variant="body2" color="success.main">
                  +8.2% vs last period
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Conversion Rate
              </Typography>
              <Typography variant="h5">3.24%</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                <TrendingUpIcon sx={{ fontSize: 18, color: '#ef4444' }} />
                <Typography variant="body2" sx={{ color: '#ef4444' }}>
                  -2.1% vs last period
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Page Views
              </Typography>
              <Typography variant="h5">1.2M</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                <TrendingUpIcon sx={{ fontSize: 18, color: '#10b981' }} />
                <Typography variant="body2" color="success.main">
                  +18.2% vs last period
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Row 1 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Line Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardHeader
              title="Revenue & User Trends"
              subheader="Monthly performance over time"
            />
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={lineChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="users"
                    stroke="#3b82f6"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#10b981"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="engagement"
                    stroke="#f59e0b"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Pie Chart */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardHeader
              title="Device Distribution"
              subheader="Traffic by device type"
            />
            <CardContent sx={{ display: 'flex', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Row 2 */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Bar Chart */}
        <Grid item xs={12} md={8}>
          <Card>
            <CardHeader
              title="Product Performance"
              subheader="Sales and profit by product"
            />
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barChartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="sales" fill="#3b82f6" />
                  <Bar dataKey="profit" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Performance Summary Card */}
        <Grid item xs={12} md={4}>
          <Card>
            <CardHeader title="Performance Summary" />
            <CardContent>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1 }}>
                  <Typography variant="body2">Week-over-week</Typography>
                  <Chip label="+5.2%" color="success" size="small" />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1 }}>
                  <Typography variant="body2">Month-over-month</Typography>
                  <Chip label="+12.5%" color="success" size="small" />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1 }}>
                  <Typography variant="body2">Year-over-year</Typography>
                  <Chip label="+45.8%" color="success" size="small" />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', pb: 1 }}>
                  <Typography variant="body2">Target Achievement</Typography>
                  <Chip label="94%" color="primary" size="small" />
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Detailed Metrics Table */}
      <Card>
        <CardHeader title="Detailed Metrics" />
        <TableContainer component={Paper} sx={{ mb: 2 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f3f4f6' }}>
                <TableCell>Metric</TableCell>
                <TableCell align="right">Value</TableCell>
                <TableCell align="right">Change</TableCell>
                <TableCell align="center">Trend</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tableData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>{row.metric}</TableCell>
                  <TableCell align="right">
                    <Typography variant="body2" fontWeight={500}>
                      {row.value}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    <Typography
                      variant="body2"
                      sx={{
                        color: row.trend === 'up' ? '#10b981' : '#ef4444',
                      }}
                    >
                      {row.change}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={row.trend === 'up' ? '↑ Up' : '↓ Down'}
                      size="small"
                      color={row.trend === 'up' ? 'success' : 'error'}
                      variant="outlined"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Container>
  );
};
