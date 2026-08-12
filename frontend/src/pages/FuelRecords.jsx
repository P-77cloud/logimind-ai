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
import FuelRecordModal from '../components/modals/FuelRecordModal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import api from '../api/axiosConfig';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';

const FuelRecords = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [fuelRecords, setFuelRecords] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVehicleFilter, setSelectedVehicleFilter] = useState('');

  // Modals state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const isAdmin = user?.role === 'ADMIN';

  useEffect(() => {
    fetchFuelRecords();
    fetchVehiclesAndDrivers();
  }, [page, rowsPerPage, selectedVehicleFilter]);

  const fetchVehiclesAndDrivers = async () => {
    try {
      const [vRes, dRes] = await Promise.all([
        api.get('/vehicles?size=100'),
        api.get('/drivers?size=100'),
      ]);
      if (vRes.data?.data?.content) setVehicles(vRes.data.data.content);
      if (dRes.data?.data?.content) setDrivers(dRes.data.data.content);
    } catch (err) {
      console.error('Error fetching vehicles or drivers', err);
    }
  };

  const fetchFuelRecords = async () => {
    setLoading(true);
    try {
      let endpoint = `/fuel-records?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      if (selectedVehicleFilter) {
        endpoint = `/fuel-records/vehicle/${selectedVehicleFilter}?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      }
      const response = await api.get(endpoint);
      const data = response.data?.data;
      if (data) {
        setFuelRecords(data.content || []);
        setTotalElements(data.totalElements || 0);
      }
    } catch (err) {
      console.error('Error fetching fuel records', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (formData) => {
    setSubmitLoading(true);
    try {
      if (selectedRecord) {
        await api.put(`/fuel-records/${selectedRecord.id}`, formData);
        showNotification('Fuel record updated successfully!', 'success');
      } else {
        await api.post('/fuel-records', formData);
        showNotification('Fuel record logged successfully!', 'success');
      }
      setModalOpen(false);
      setSelectedRecord(null);
      fetchFuelRecords();
    } catch (err) {
      console.error('Failed to save fuel record', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedRecord) return;
    setSubmitLoading(true);
    try {
      await api.delete(`/fuel-records/${selectedRecord.id}`);
      showNotification('Fuel record deleted successfully!', 'success');
      setDeleteDialogOpen(false);
      setSelectedRecord(null);
      fetchFuelRecords();
    } catch (err) {
      console.error('Failed to delete fuel record', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const filteredRecords = fuelRecords.filter((r) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const station = r.gasStationLocation?.toLowerCase() || '';
    const plate = r.vehicle?.licensePlate?.toLowerCase() || '';
    const driverName = r.driver?.user ? `${r.driver.user.firstName} ${r.driver.user.lastName}`.toLowerCase() : '';
    return station.includes(q) || plate.includes(q) || driverName.includes(q);
  });

  const columns = [
    { field: 'id', headerName: 'ID', width: 60 },
    {
      field: 'refuelDate',
      headerName: 'Date & Time',
      minWidth: 160,
      renderCell: (row) =>
        row.refuelDate ? new Date(row.refuelDate).toLocaleString() : 'N/A',
    },
    {
      field: 'vehicle',
      headerName: 'Vehicle',
      minWidth: 160,
      renderCell: (row) =>
        row.vehicle ? `${row.vehicle.make} (${row.vehicle.licensePlate})` : 'N/A',
    },
    {
      field: 'driver',
      headerName: 'Driver',
      minWidth: 150,
      renderCell: (row) =>
        row.driver?.user ? `${row.driver.user.firstName} ${row.driver.user.lastName}` : 'Unassigned',
    },
    {
      field: 'liters',
      headerName: 'Volume',
      minWidth: 110,
      renderCell: (row) => `${row.liters || 0} L`,
    },
    {
      field: 'costPerLiter',
      headerName: 'Price / L',
      minWidth: 110,
      renderCell: (row) => `$${row.costPerLiter || 0}`,
    },
    {
      field: 'totalCost',
      headerName: 'Total Cost',
      minWidth: 130,
      renderCell: (row) => (
        <Typography variant="body2" sx={{ fontWeight: 800, color: '#f59e0b' }}>
          ${(row.totalCost || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </Typography>
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      minWidth: 130,
      align: 'right',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="View Details">
            <IconButton
              size="small"
              onClick={() => {
                setSelectedRecord(row);
                setViewDialogOpen(true);
              }}
              sx={{ color: '#60a5fa' }}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit Log">
            <IconButton
              size="small"
              onClick={() => {
                setSelectedRecord(row);
                setModalOpen(true);
              }}
              sx={{ color: '#f59e0b' }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {isAdmin && (
            <Tooltip title="Delete Log">
              <IconButton
                size="small"
                onClick={() => {
                  setSelectedRecord(row);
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
        title="Fuel & Refueling Records"
        subtitle="Track refueling logs, liters consumed, cost per liter, and gas station telemetry"
        action={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => {
              setSelectedRecord(null);
              setModalOpen(true);
            }}
          >
            Log Refueling
          </Button>
        }
      />

      <Paper sx={{ p: 2, mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          placeholder="Search gas station or license plate..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ minWidth: 280 }}
          InputProps={{
            startAdornment: <SearchIcon sx={{ color: '#94a3b8', mr: 1, fontSize: 20 }} />,
          }}
        />

        <TextField
          select
          label="Filter Vehicle"
          value={selectedVehicleFilter}
          onChange={(e) => {
            setSelectedVehicleFilter(e.target.value);
            setPage(0);
          }}
          sx={{ minWidth: 200 }}
        >
          <MenuItem value="">All Vehicles</MenuItem>
          {vehicles.map((v) => (
            <MenuItem key={v.id} value={v.id}>
              {v.make} ({v.licensePlate})
            </MenuItem>
          ))}
        </TextField>

        <IconButton onClick={fetchFuelRecords} sx={{ color: '#94a3b8', ml: 'auto' }}>
          <RefreshIcon />
        </IconButton>
      </Paper>

      <DataTable
        columns={columns}
        rows={filteredRecords}
        loading={loading}
        page={page}
        rowsPerPage={rowsPerPage}
        totalElements={totalElements}
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        emptyMessage="No fuel records logged"
      />

      <FuelRecordModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedRecord}
        vehicles={vehicles}
        drivers={drivers}
        loading={submitLoading}
      />

      {/* Detail Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc' }}>Refueling Event Details</DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          {selectedRecord && (
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Vehicle</Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, color: '#3b82f6' }}>
                  {selectedRecord.vehicle ? `${selectedRecord.vehicle.make} (${selectedRecord.vehicle.licensePlate})` : 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Driver</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {selectedRecord.driver?.user ? `${selectedRecord.driver.user.firstName} ${selectedRecord.driver.user.lastName}` : 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Volume Refueled</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedRecord.liters} Liters</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Price / Liter</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>${selectedRecord.costPerLiter}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Total Expense</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#f59e0b' }}>
                  ${(selectedRecord.totalCost || 0).toFixed(2)}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Odometer</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedRecord.odometerReading ? `${selectedRecord.odometerReading} km` : 'N/A'}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Date</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {selectedRecord.refuelDate ? new Date(selectedRecord.refuelDate).toLocaleString() : 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Gas Station Location</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedRecord.gasStationLocation || 'N/A'}</Typography>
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
        title="Delete Fuel Record"
        content="Are you sure you want to delete this refueling record?"
        loading={submitLoading}
      />
    </Box>
  );
};

export default FuelRecords;
