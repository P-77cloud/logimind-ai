import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  MenuItem,
  IconButton,
  Tooltip,
  Paper,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  Menu,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import RefreshIcon from '@mui/icons-material/Refresh';
import ChangeCircleIcon from '@mui/icons-material/ChangeCircle';

import PageHeader from '../components/common/PageHeader';
import DataTable from '../components/common/DataTable';
import StatusChip from '../components/common/StatusChip';
import TripModal from '../components/modals/TripModal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import api from '../api/axiosConfig';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';

const Trips = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [trips, setTrips] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  // Modals state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  // Status Change Menu
  const [anchorEl, setAnchorEl] = useState(null);
  const [statusTargetTrip, setStatusTargetTrip] = useState(null);

  const isAdmin = user?.role === 'ADMIN';
  const isManagerOrAdmin = user?.role === 'ADMIN' || user?.role === 'MANAGER';

  useEffect(() => {
    fetchTrips();
    fetchDriversAndVehicles();
  }, [page, rowsPerPage, statusFilter]);

  const fetchDriversAndVehicles = async () => {
    try {
      const [dRes, vRes] = await Promise.all([
        api.get('/drivers?size=100'),
        api.get('/vehicles?size=100'),
      ]);
      if (dRes.data?.data?.content) setDrivers(dRes.data.data.content);
      if (vRes.data?.data?.content) setVehicles(vRes.data.data.content);
    } catch (err) {
      console.error('Error fetching drivers or vehicles', err);
    }
  };

  const fetchTrips = async () => {
    setLoading(true);
    try {
      let endpoint = `/trips?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      if (statusFilter) {
        endpoint = `/trips/status/${statusFilter}?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      }
      const response = await api.get(endpoint);
      const data = response.data?.data;
      if (data) {
        setTrips(data.content || []);
        setTotalElements(data.totalElements || 0);
      }
    } catch (err) {
      console.error('Error fetching trips', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (formData) => {
    setSubmitLoading(true);
    try {
      if (selectedTrip) {
        await api.put(`/trips/${selectedTrip.id}`, formData);
        showNotification('Trip updated successfully!', 'success');
      } else {
        await api.post('/trips', formData);
        showNotification('Trip scheduled successfully!', 'success');
      }
      setModalOpen(false);
      setSelectedTrip(null);
      fetchTrips();
    } catch (err) {
      console.error('Failed to save trip', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleUpdateStatus = async (newStatus) => {
    if (!statusTargetTrip) return;
    try {
      await api.patch(`/trips/${statusTargetTrip.id}/status?status=${newStatus}`);
      showNotification(`Trip status updated to ${newStatus}`, 'success');
      setAnchorEl(null);
      setStatusTargetTrip(null);
      fetchTrips();
    } catch (err) {
      console.error('Failed to update trip status', err);
    }
  };

  const handleDelete = async () => {
    if (!selectedTrip) return;
    setSubmitLoading(true);
    try {
      await api.delete(`/trips/${selectedTrip.id}`);
      showNotification('Trip deleted successfully!', 'success');
      setDeleteDialogOpen(false);
      setSelectedTrip(null);
      fetchTrips();
    } catch (err) {
      console.error('Failed to delete trip', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const filteredTrips = trips.filter((t) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const code = t.tripNumber?.toLowerCase() || '';
    const start = t.startLocation?.toLowerCase() || '';
    const end = t.endLocation?.toLowerCase() || '';
    const driverName = t.driver?.user ? `${t.driver.user.firstName} ${t.driver.user.lastName}`.toLowerCase() : '';
    const plate = t.vehicle?.licensePlate?.toLowerCase() || '';
    return code.includes(q) || start.includes(q) || end.includes(q) || driverName.includes(q) || plate.includes(q);
  });

  const columns = [
    { field: 'id', headerName: 'ID', width: 60 },
    {
      field: 'tripNumber',
      headerName: 'Trip Code',
      minWidth: 120,
      renderCell: (row) => (
        <Typography variant="body2" sx={{ fontWeight: 800, color: '#8b5cf6' }}>
          {row.tripNumber}
        </Typography>
      ),
    },
    {
      field: 'route',
      headerName: 'Route Destination',
      minWidth: 220,
      renderCell: (row) => (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 700, color: '#f8fafc' }}>
            {row.startLocation} → {row.endLocation}
          </Typography>

          <Typography variant="caption" sx={{ color: '#94a3b8' }}>
            {row.distanceKm ? `${row.distanceKm} km` : 'Est. Distance N/A'}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'driver',
      headerName: 'Assigned Driver',
      minWidth: 160,
      renderCell: (row) =>
        row.driver?.user ? `${row.driver.user.firstName} ${row.driver.user.lastName}` : 'Unassigned',
    },
    {
      field: 'vehicle',
      headerName: 'Vehicle',
      minWidth: 160,
      renderCell: (row) =>
        row.vehicle ? `${row.vehicle.make} (${row.vehicle.licensePlate})` : 'Unassigned',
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
      minWidth: 160,
      align: 'right',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="Update Status">
            <IconButton
              size="small"
              onClick={(e) => {
                setAnchorEl(e.currentTarget);
                setStatusTargetTrip(row);
              }}
              sx={{ color: '#06b6d4' }}
            >
              <ChangeCircleIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="View Trip Details">
            <IconButton
              size="small"
              onClick={() => {
                setSelectedTrip(row);
                setViewDialogOpen(true);
              }}
              sx={{ color: '#60a5fa' }}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {isManagerOrAdmin && (
            <Tooltip title="Edit Trip">
              <IconButton
                size="small"
                onClick={() => {
                  setSelectedTrip(row);
                  setModalOpen(true);
                }}
                sx={{ color: '#f59e0b' }}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
          {isAdmin && (
            <Tooltip title="Delete Trip">
              <IconButton
                size="small"
                onClick={() => {
                  setSelectedTrip(row);
                  setDeleteDialogOpen(true);
                }}
                sx={{ color: '#ef4444' }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Fleet Trip Dispatches"
        subtitle="Manage route scheduling, vehicle-driver pairings, and live trip status updates"
        action={
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={() => {
              setSelectedTrip(null);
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
            Schedule Trip
          </Button>
        }
      />

      <Paper sx={{ p: 2, mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          placeholder="Search trip code, route or driver..."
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
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">All Statuses</MenuItem>
          <MenuItem value="PLANNED">Planned</MenuItem>
          <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
          <MenuItem value="COMPLETED">Completed</MenuItem>
          <MenuItem value="CANCELLED">Cancelled</MenuItem>
        </TextField>

        <IconButton onClick={fetchTrips} sx={{ color: '#94a3b8', ml: 'auto' }}>
          <RefreshIcon />
        </IconButton>
      </Paper>

      <DataTable
        columns={columns}
        rows={filteredTrips}
        loading={loading}
        page={page}
        rowsPerPage={rowsPerPage}
        totalElements={totalElements}
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        emptyMessage="No trip dispatches found"
      />

      {/* Modal */}
      <TripModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedTrip}
        drivers={drivers}
        vehicles={vehicles}
        loading={submitLoading}
      />

      {/* Status Change Quick Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <MenuItem onClick={() => handleUpdateStatus('PLANNED')}>Set PLANNED</MenuItem>
        <MenuItem onClick={() => handleUpdateStatus('IN_PROGRESS')}>Set IN_PROGRESS</MenuItem>
        <MenuItem onClick={() => handleUpdateStatus('COMPLETED')}>Set COMPLETED</MenuItem>
        <MenuItem onClick={() => handleUpdateStatus('CANCELLED')}>Set CANCELLED</MenuItem>
      </Menu>

      {/* View Detail Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc' }}>Trip Dispatch Summary</DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          {selectedTrip && (
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Trip Code</Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, color: '#8b5cf6' }}>{selectedTrip.tripNumber}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Status</Typography>
                <Box sx={{ mt: 0.5 }}>
                  <StatusChip status={selectedTrip.status} />
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Origin to Destination</Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#f8fafc' }}>
                  {selectedTrip.startLocation} → {selectedTrip.endLocation}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Driver</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {selectedTrip.driver?.user ? `${selectedTrip.driver.user.firstName} ${selectedTrip.driver.user.lastName}` : 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Vehicle</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {selectedTrip.vehicle ? `${selectedTrip.vehicle.make} (${selectedTrip.vehicle.licensePlate})` : 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Est. Distance</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedTrip.distanceKm || 0} km</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Scheduled Start</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {selectedTrip.scheduledStartTime ? new Date(selectedTrip.scheduledStartTime).toLocaleString() : 'N/A'}
                </Typography>
              </Grid>
              {selectedTrip.notes && (
                <Grid item xs={12}>
                  <Typography variant="caption" sx={{ color: '#94a3b8' }}>Notes</Typography>
                  <Typography variant="body2" sx={{ fontStyle: 'italic', color: '#cbd5e1' }}>
                    {selectedTrip.notes}
                  </Typography>
                </Grid>
              )}
            </Grid>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setViewDialogOpen(false)} variant="contained">Close</Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDelete}
        title="Delete Trip Dispatch"
        content={`Are you sure you want to delete trip code "${selectedTrip?.tripNumber}"?`}
        loading={submitLoading}
      />
    </Box>
  );
};

export default Trips;
