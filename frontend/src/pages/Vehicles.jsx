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
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import RefreshIcon from '@mui/icons-material/Refresh';

import PageHeader from '../components/common/PageHeader';
import DataTable from '../components/common/DataTable';
import StatusChip from '../components/common/StatusChip';
import VehicleModal from '../components/modals/VehicleModal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import api from '../api/axiosConfig';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';

const Vehicles = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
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
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const isAdmin = user?.role === 'ADMIN';
  const isManagerOrAdmin = user?.role === 'ADMIN' || user?.role === 'MANAGER';

  useEffect(() => {
    fetchVehicles();
  }, [page, rowsPerPage, statusFilter]);

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      let endpoint = `/vehicles?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      if (statusFilter) {
        endpoint = `/vehicles/status/${statusFilter}?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      }
      const response = await api.get(endpoint);
      const data = response.data?.data;
      if (data) {
        setVehicles(data.content || []);
        setTotalElements(data.totalElements || 0);
      }
    } catch (err) {
      console.error('Error fetching vehicles', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (formData) => {
    setSubmitLoading(true);
    try {
      if (selectedVehicle) {
        await api.put(`/vehicles/${selectedVehicle.id}`, formData);
        showNotification('Vehicle asset updated successfully!', 'success');
      } else {
        await api.post('/vehicles', formData);
        showNotification('Vehicle asset created successfully!', 'success');
      }
      setModalOpen(false);
      setSelectedVehicle(null);
      fetchVehicles();
    } catch (err) {
      console.error('Failed to save vehicle', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedVehicle) return;
    setSubmitLoading(true);
    try {
      await api.delete(`/vehicles/${selectedVehicle.id}`);
      showNotification('Vehicle asset deleted successfully!', 'success');
      setDeleteDialogOpen(false);
      setSelectedVehicle(null);
      fetchVehicles();
    } catch (err) {
      console.error('Failed to delete vehicle', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const filteredVehicles = vehicles.filter((v) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const plate = v.licensePlate?.toLowerCase() || '';
    const make = v.make?.toLowerCase() || '';
    const model = v.model?.toLowerCase() || '';
    const vin = v.vin?.toLowerCase() || '';
    return plate.includes(q) || make.includes(q) || model.includes(q) || vin.includes(q);
  });

  const columns = [
    { field: 'id', headerName: 'ID', width: 70 },
    {
      field: 'licensePlate',
      headerName: 'Plate Number',
      minWidth: 130,
      renderCell: (row) => (
        <Typography variant="body2" sx={{ fontWeight: 800, color: '#3b82f6' }}>
          {row.licensePlate}
        </Typography>
      ),
    },
    {
      field: 'vehicleInfo',
      headerName: 'Make & Model',
      minWidth: 180,
      renderCell: (row) => `${row.make} ${row.model} (${row.year || 'N/A'})`,
    },
    { field: 'fuelType', headerName: 'Fuel Type', minWidth: 120 },
    {
      field: 'capacityTons',
      headerName: 'Capacity',
      minWidth: 110,
      renderCell: (row) => `${row.capacityTons || 0} Tons`,
    },
    {
      field: 'currentMileage',
      headerName: 'Mileage',
      minWidth: 130,
      renderCell: (row) => `${(row.currentMileage || 0).toLocaleString()} km`,
    },
    {
      field: 'status',
      headerName: 'Status',
      minWidth: 150,
      renderCell: (row) => <StatusChip status={row.status} />,
    },
    {
      field: 'actions',
      headerName: 'Actions',
      minWidth: 140,
      align: 'right',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="View Details">
            <IconButton
              size="small"
              onClick={() => {
                setSelectedVehicle(row);
                setViewDialogOpen(true);
              }}
              sx={{ color: '#60a5fa' }}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {isManagerOrAdmin && (
            <Tooltip title="Edit Asset">
              <IconButton
                size="small"
                onClick={() => {
                  setSelectedVehicle(row);
                  setModalOpen(true);
                }}
                sx={{ color: '#f59e0b' }}
              >
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          )}
          {isAdmin && (
            <Tooltip title="Delete Asset">
              <IconButton
                size="small"
                onClick={() => {
                  setSelectedVehicle(row);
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
        title="Fleet Vehicle Assets"
        subtitle="Manage trucks, vans, telematics specs, mileage tracking, and status"
        action={
          <Button
            variant="contained"
            size="large"
            startIcon={<AddIcon />}
            onClick={() => {
              setSelectedVehicle(null);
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
            Add Vehicle
          </Button>
        }
      />

      <Paper sx={{ p: 2, mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          placeholder="Search license plate, make, model or VIN..."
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
          <MenuItem value="AVAILABLE">Available</MenuItem>
          <MenuItem value="IN_USE">In Use</MenuItem>
          <MenuItem value="UNDER_MAINTENANCE">Under Maintenance</MenuItem>
          <MenuItem value="DECOMMISSIONED">Decommissioned</MenuItem>
        </TextField>

        <IconButton onClick={fetchVehicles} sx={{ color: '#94a3b8', ml: 'auto' }}>
          <RefreshIcon />
        </IconButton>
      </Paper>

      <DataTable
        columns={columns}
        rows={filteredVehicles}
        loading={loading}
        page={page}
        rowsPerPage={rowsPerPage}
        totalElements={totalElements}
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        emptyMessage="No vehicle assets found"
      />

      <VehicleModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedVehicle}
        loading={submitLoading}
      />

      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc' }}>Vehicle Asset Specifications</DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          {selectedVehicle && (
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>License Plate</Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, color: '#3b82f6' }}>{selectedVehicle.licensePlate}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Make & Model</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedVehicle.make} {selectedVehicle.model}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Manufacture Year</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedVehicle.year || 'N/A'}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Fuel Type</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedVehicle.fuelType}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>VIN Number</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, fontFamily: 'monospace' }}>{selectedVehicle.vin || 'N/A'}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Capacity</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedVehicle.capacityTons} Tons</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Current Mileage</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{(selectedVehicle.currentMileage || 0).toLocaleString()} km</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Current Status</Typography>
                <Box sx={{ mt: 0.5 }}>
                  <StatusChip status={selectedVehicle.status} />
                </Box>
              </Grid>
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
        title="Delete Vehicle Asset"
        content={`Are you sure you want to delete vehicle asset "${selectedVehicle?.licensePlate}"?`}
        loading={submitLoading}
      />
    </Box>
  );
};

export default Vehicles;
