import { useState } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  CardHeader,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Menu,
  Typography,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Alert,
} from '@mui/material';
import {
  Download as DownloadIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  MoreVert as MoreVertIcon,
  Add as AddIcon,
  FileDownload as FileDownloadIcon,
  Share as ShareIcon,
} from '@mui/icons-material';

interface Report {
  id: number;
  name: string;
  type: string;
  createdDate: string;
  status: 'completed' | 'pending' | 'failed';
  format: 'PDF' | 'CSV' | 'Excel';
  size: string;
  downloadUrl: string;
}

const mockReports: Report[] = [
  {
    id: 1,
    name: 'Q2 Revenue Report',
    type: 'Financial',
    createdDate: '2024-05-20',
    status: 'completed',
    format: 'PDF',
    size: '2.4 MB',
    downloadUrl: '#',
  },
  {
    id: 2,
    name: 'User Analytics Report',
    type: 'Analytics',
    createdDate: '2024-05-19',
    status: 'completed',
    format: 'Excel',
    size: '1.8 MB',
    downloadUrl: '#',
  },
  {
    id: 3,
    name: 'Performance Metrics',
    type: 'Performance',
    createdDate: '2024-05-18',
    status: 'completed',
    format: 'PDF',
    size: '3.2 MB',
    downloadUrl: '#',
  },
  {
    id: 4,
    name: 'Customer Satisfaction Survey',
    type: 'Customer',
    createdDate: '2024-05-17',
    status: 'pending',
    format: 'Excel',
    size: '0.9 MB',
    downloadUrl: '#',
  },
  {
    id: 5,
    name: 'Marketing Campaign Analysis',
    type: 'Marketing',
    createdDate: '2024-05-16',
    status: 'completed',
    format: 'PDF',
    size: '2.1 MB',
    downloadUrl: '#',
  },
  {
    id: 6,
    name: 'Sales Performance Report',
    type: 'Sales',
    createdDate: '2024-05-15',
    status: 'completed',
    format: 'Excel',
    size: '1.5 MB',
    downloadUrl: '#',
  },
];

export const Reports = () => {
  const [reports, setReports] = useState<Report[]>(mockReports);
  const [openDialog, setOpenDialog] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);
  const [filterType, setFilterType] = useState('all');
  const [successMessage, setSuccessMessage] = useState('');

  // New report form
  const [newReport, setNewReport] = useState({
    name: '',
    type: 'Financial',
    format: 'PDF',
    dateRange: 'month',
    includeCharts: true,
    includeSummary: true,
  });

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setNewReport({
      name: '',
      type: 'Financial',
      format: 'PDF',
      dateRange: 'month',
      includeCharts: true,
      includeSummary: true,
    });
  };

  const handleGenerateReport = () => {
    if (!newReport.name) {
      alert('Please enter a report name');
      return;
    }

    const report: Report = {
      id: reports.length + 1,
      name: newReport.name,
      type: newReport.type,
      createdDate: new Date().toISOString().split('T')[0],
      status: 'completed',
      format: newReport.format,
      size: `${(Math.random() * 3 + 0.5).toFixed(1)} MB`,
      downloadUrl: '#',
    };

    setReports([report, ...reports]);
    setSuccessMessage(`Report "${report.name}" generated successfully!`);
    setTimeout(() => setSuccessMessage(''), 3000);
    handleCloseDialog();
  };

  const handleDownload = (report: Report) => {
    alert(`Downloading ${report.name}.${report.format.toLowerCase()}`);
  };

  const handleDelete = (id: number) => {
    setReports(reports.filter((r) => r.id !== id));
    setSuccessMessage('Report deleted successfully');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, report: Report) => {
    setAnchorEl(event.currentTarget);
    setSelectedReport(report);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const filteredReports =
    filterType === 'all' ? reports : reports.filter((r) => r.type === filterType);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'failed':
        return 'error';
      default:
        return 'default';
    }
  };

  const getTypeColor = (type: string) => {
    const colors: { [key: string]: any } = {
      Financial: 'primary',
      Analytics: 'info',
      Performance: 'success',
      Customer: 'warning',
      Marketing: 'secondary',
      Sales: 'error',
    };
    return colors[type] || 'default';
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
            Reports
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Generate and manage enterprise reports
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenDialog}
          size="large"
        >
          Generate Report
        </Button>
      </Box>

      {/* Success Message */}
      {successMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {successMessage}
        </Alert>
      )}

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Reports
              </Typography>
              <Typography variant="h5">{reports.length}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Completed
              </Typography>
              <Typography variant="h5">
                {reports.filter((r) => r.status === 'completed').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Pending
              </Typography>
              <Typography variant="h5">
                {reports.filter((r) => r.status === 'pending').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Size
              </Typography>
              <Typography variant="h5">
                {(reports.length * 2.3).toFixed(1)} MB
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filter */}
      <Box sx={{ mb: 3 }}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Filter by Type</InputLabel>
          <Select
            value={filterType}
            label="Filter by Type"
            onChange={(e) => setFilterType(e.target.value)}
          >
            <MenuItem value="all">All Reports</MenuItem>
            <MenuItem value="Financial">Financial</MenuItem>
            <MenuItem value="Analytics">Analytics</MenuItem>
            <MenuItem value="Performance">Performance</MenuItem>
            <MenuItem value="Customer">Customer</MenuItem>
            <MenuItem value="Marketing">Marketing</MenuItem>
            <MenuItem value="Sales">Sales</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Reports Table */}
      <Card>
        <CardHeader title="Recent Reports" />
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f3f4f6' }}>
                <TableCell>Report Name</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Created Date</TableCell>
                <TableCell>Format</TableCell>
                <TableCell>Size</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredReports.map((report) => (
                <TableRow key={report.id}>
                  <TableCell>
                    <Typography variant="body2" fontWeight={500}>
                      {report.name}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={report.type}
                      color={getTypeColor(report.type)}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>{report.createdDate}</TableCell>
                  <TableCell>
                    <Chip label={report.format} size="small" />
                  </TableCell>
                  <TableCell>{report.size}</TableCell>
                  <TableCell>
                    <Chip
                      label={report.status}
                      color={getStatusColor(report.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuOpen(e, report)}
                    >
                      <MoreVertIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Menu */}
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
        <MenuItem
          onClick={() => {
            if (selectedReport) handleDownload(selectedReport);
            handleMenuClose();
          }}
        >
          <DownloadIcon sx={{ mr: 1 }} fontSize="small" />
          Download
        </MenuItem>
        <MenuItem onClick={handleMenuClose}>
          <ShareIcon sx={{ mr: 1 }} fontSize="small" />
          Share
        </MenuItem>
        <MenuItem
          onClick={() => {
            if (selectedReport) handleDelete(selectedReport.id);
            handleMenuClose();
          }}
          sx={{ color: 'error.main' }}
        >
          <DeleteIcon sx={{ mr: 1 }} fontSize="small" />
          Delete
        </MenuItem>
      </Menu>

      {/* Generate Report Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Generate New Report</DialogTitle>
        <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
          <TextField
            fullWidth
            label="Report Name"
            placeholder="Enter report name"
            value={newReport.name}
            onChange={(e) => setNewReport({ ...newReport, name: e.target.value })}
          />

          <FormControl fullWidth>
            <InputLabel>Report Type</InputLabel>
            <Select
              value={newReport.type}
              label="Report Type"
              onChange={(e) => setNewReport({ ...newReport, type: e.target.value })}
            >
              <MenuItem value="Financial">Financial</MenuItem>
              <MenuItem value="Analytics">Analytics</MenuItem>
              <MenuItem value="Performance">Performance</MenuItem>
              <MenuItem value="Customer">Customer</MenuItem>
              <MenuItem value="Marketing">Marketing</MenuItem>
              <MenuItem value="Sales">Sales</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Format</InputLabel>
            <Select
              value={newReport.format}
              label="Format"
              onChange={(e) =>
                setNewReport({ ...newReport, format: e.target.value as any })
              }
            >
              <MenuItem value="PDF">PDF</MenuItem>
              <MenuItem value="Excel">Excel</MenuItem>
              <MenuItem value="CSV">CSV</MenuItem>
            </Select>
          </FormControl>

          <FormControl fullWidth>
            <InputLabel>Date Range</InputLabel>
            <Select
              value={newReport.dateRange}
              label="Date Range"
              onChange={(e) => setNewReport({ ...newReport, dateRange: e.target.value })}
            >
              <MenuItem value="week">Last 7 days</MenuItem>
              <MenuItem value="month">Last 30 days</MenuItem>
              <MenuItem value="quarter">Last Quarter</MenuItem>
              <MenuItem value="year">Last Year</MenuItem>
            </Select>
          </FormControl>

          <FormGroup>
            <FormControlLabel
              control={
                <Checkbox
                  checked={newReport.includeCharts}
                  onChange={(e) =>
                    setNewReport({ ...newReport, includeCharts: e.target.checked })
                  }
                />
              }
              label="Include Charts"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={newReport.includeSummary}
                  onChange={(e) =>
                    setNewReport({ ...newReport, includeSummary: e.target.checked })
                  }
                />
              }
              label="Include Summary"
            />
          </FormGroup>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button
            onClick={handleGenerateReport}
            variant="contained"
            startIcon={<FileDownloadIcon />}
          >
            Generate
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Reports;
