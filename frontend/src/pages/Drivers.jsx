import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  MenuItem,
  IconButton,
  Tooltip,
  Paper,
  Rating,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import RefreshIcon from '@mui/icons-material/Refresh';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

import PageHeader from '../components/common/PageHeader';
import DataTable from '../components/common/DataTable';
import StatusChip from '../components/common/StatusChip';
import DriverModal from '../components/modals/DriverModal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import api from '../api/axiosConfig';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';

const Drivers = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [drivers, setDrivers] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Modals state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  // Role permissions
  const role = user?.role?.toUpperCase() || 'ADMIN';
  const isAdmin = role === 'ADMIN';
  const isManagerOrAdmin = role === 'ADMIN' || role === 'MANAGER';

  useEffect(() => {
    fetchDrivers();
    fetchUsers();
  }, [page, rowsPerPage, statusFilter]);

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users?size=100');
      if (res.data?.data?.content) {
        setUsers(res.data.data.content);
      }
    } catch (err) {
      console.error('Failed to fetch users list', err);
    }
  };

  const fetchDrivers = async () => {
    setLoading(true);
    try {
      let endpoint = `/drivers?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      if (statusFilter) {
        endpoint = `/drivers/status/${statusFilter}?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      }
      const response = await api.get(endpoint);
      const data = response.data?.data;
      if (data) {
        setDrivers(data.content || []);
        setTotalElements(data.totalElements || 0);
      }
    } catch (err) {
      console.error('Error fetching drivers list', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (formData) => {
    setSubmitLoading(true);
    try {
      if (selectedDriver) {
        await api.put(`/drivers/${selectedDriver.id}`, formData);
        showNotification('Driver updated successfully!', 'success');
      } else {
        await api.post('/drivers', formData);
        showNotification('Driver created successfully!', 'success');
      }
      setModalOpen(false);
      setSelectedDriver(null);
      fetchDrivers();
    } catch (err) {
      console.error('Failed to save driver', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedDriver) return;
    setSubmitLoading(true);
    try {
      await api.delete(`/drivers/${selectedDriver.id}`);
      showNotification('Driver deleted successfully!', 'success');
      setDeleteDialogOpen(false);
      setSelectedDriver(null);
      fetchDrivers();
    } catch (err) {
      console.error('Failed to delete driver', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  // Search filter
  const filteredDrivers = drivers.filter((d) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const name = d.user ? `${d.user.firstName || ''} ${d.user.lastName || ''}`.toLowerCase() : '';
    const username = d.user?.username?.toLowerCase() || '';
    const license = d.licenseNumber?.toLowerCase() || '';
    const email = d.user?.email?.toLowerCase() || '';
    return name.includes(q) || username.includes(q) || license.includes(q) || email.includes(q);
  });

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    {
      field: 'name',
      headerName: 'Driver Name',
      minWidth: 190,
      renderCell: (row) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 700, color: '#f8fafc' }}>
            {row.user ? `${row.user.firstName || ''} ${row.user.lastName || ''}`.trim() || row.user.username : `Driver #${row.id}`}
          </Typography>
          <Typography variant="caption" sx={{ color: '#94a3b8' }}>
            {row.user?.email || 'No Email'}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'licenseNumber',
      headerName: 'License No.',
      minWidth: 150,
      renderCell: (row) => (
        <Typography variant="body2" sx={{ fontWeight: 700, color: '#3b82f6', fontFamily: 'monospace' }}>
          {row.licenseNumber}
        </Typography>
      ),
    },
    { field: 'licenseCategory', headerName: 'Category', minWidth: 150 },
    {
      field: 'experienceYears',
      headerName: 'Experience',
      minWidth: 120,
      renderCell: (row) => `${row.experienceYears || 0} Yrs`,
    },
    {
      field: 'rating',
      headerName: 'Rating',
      minWidth: 140,
      renderCell: (row) => (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Rating value={row.rating || 5} precision={0.1} size="small" readOnly />
          <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>
            ({row.rating || 5.0})
          </Typography>
        </Box>
      ),
    },
    {
      field: 'status',
      headerName: 'Status',
      minWidth: 140,
      renderCell: (row) => <StatusChip status={row.status} />,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      minWidth: 150,
      align: 'right',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="View Driver Profile">
            <IconButton
              size="small"
              onClick={() => {
                setSelectedDriver(row);
                setViewDialogOpen(true);
              }}
              sx={{ color: '#60a5fa' }}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit Driver">
            <IconButton
              size="small"
              onClick={() => {
                setSelectedDriver(row);
                setModalOpen(true);
              }}
              sx={{ color: '#f59e0b' }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete Driver">
            <IconButton
              size="small"
              onClick={() => {
                setSelectedDriver(row);
                setDeleteDialogOpen(true);
              }}
              sx={{ color: '#ef4444' }}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Fleet Drivers"
        subtitle="Manage driver personnel, licensing, ratings, and assignment availability"
        action={
          <Button
            variant="contained"
            size="large"
            startIcon={<PersonAddIcon />}
            onClick={() => {
              setSelectedDriver(null);
              setModalOpen(true);
            }}
            sx={{
              px: 3,
              py: 1.2,
              fontWeight: 700,
              borderRadius: 2.5,
              boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            }}
          >
            Add Driver
          </Button>
        }
      />

      {/* Search and Status Filters */}
      <Paper sx={{ p: 2, mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          placeholder="Search driver name, username or license..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ minWidth: 280 }}
          InputProps={{
            startAdornment: <SearchIcon sx={{ color: '#94a3b8', mr: 1, fontSize: 20 }} />,
          }}
        />

        <TextField
          select
          label="Filter Status"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(0);
          }}
          sx={{ minWidth: 160 }}
        >
          <MenuItem value="">All Statuses</MenuItem>
          <MenuItem value="AVAILABLE">Available</MenuItem>
          <MenuItem value="ON_TRIP">On Trip</MenuItem>
          <MenuItem value="OFF_DUTY">Off Duty</MenuItem>
          <MenuItem value="SUSPENDED">Suspended</MenuItem>
        </TextField>

        <IconButton onClick={fetchDrivers} sx={{ color: '#94a3b8', ml: 'auto' }}>
          <RefreshIcon />
        </IconButton>
      </Paper>

      {/* Drivers Data Table */}
      <DataTable
        columns={columns}
        rows={filteredDrivers}
        loading={loading}
        page={page}
        rowsPerPage={rowsPerPage}
        totalElements={totalElements}
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        emptyMessage="No driver records found"
      />

      {/* Add / Edit Driver Modal */}
      <DriverModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedDriver}
        users={users}
        loading={submitLoading}
      />

      {/* View Driver Profile Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc' }}>Driver Profile Details</DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          {selectedDriver && (
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>User Account Name</Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, color: '#f8fafc' }}>
                  {selectedDriver.user ? `${selectedDriver.user.firstName || ''} ${selectedDriver.user.lastName || ''}`.trim() || selectedDriver.user.username : 'N/A'}
                </Typography>
                <Typography variant="caption" sx={{ color: '#64748b' }}>
                  {selectedDriver.user?.email}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>License Number</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#3b82f6', fontFamily: 'monospace' }}>
                  {selectedDriver.licenseNumber}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>License Category</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: '#f8fafc' }}>
                  {selectedDriver.licenseCategory || 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Experience</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: '#f8fafc' }}>
                  {selectedDriver.experienceYears} Years
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Status</Typography>
                <Box sx={{ mt: 0.5 }}>
                  <StatusChip status={selectedDriver.status} />
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Performance Rating</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                  <Rating value={selectedDriver.rating || 5} precision={0.1} readOnly />
                  <Typography variant="body2" sx={{ fontWeight: 700 }}>
                    {selectedDriver.rating || 5.0} / 5.0
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setViewDialogOpen(false)} variant="contained">Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Driver Confirmation */}
      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDelete}
        title="Delete Driver Record"
        content={`Are you sure you want to delete driver record "${selectedDriver?.licenseNumber}"? This action cannot be undone.`}
        loading={submitLoading}
      />
    </Box>
  );
};

export default Drivers;
