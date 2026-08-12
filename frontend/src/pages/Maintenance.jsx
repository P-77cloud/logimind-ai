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
  Chip,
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
import MaintenanceModal from '../components/modals/MaintenanceModal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import api from '../api/axiosConfig';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';

const Maintenance = () => {
  const { user } = useAuth();
  const { showNotification } = useNotification();
  const [records, setRecords] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [vehicleFilter, setVehicleFilter] = useState('');

  // Modals state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const isAdmin = user?.role === 'ADMIN';
  const isManagerOrAdmin = user?.role === 'ADMIN' || user?.role === 'MANAGER';

  useEffect(() => {
    fetchRecords();
    fetchVehicles();
  }, [page, rowsPerPage, statusFilter, vehicleFilter]);

  const fetchVehicles = async () => {
    try {
      const res = await api.get('/vehicles?size=100');
      if (res.data?.data?.content) setVehicles(res.data.data.content);
    } catch (err) {
      console.error('Error fetching vehicles', err);
    }
  };

  const fetchRecords = async () => {
    setLoading(true);
    try {
      let endpoint = `/maintenance-records?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      if (statusFilter) {
        endpoint = `/maintenance-records/status/${statusFilter}?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      } else if (vehicleFilter) {
        endpoint = `/maintenance-records/vehicle/${vehicleFilter}?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      }
      const response = await api.get(endpoint);
      const data = response.data?.data;
      if (data) {
        setRecords(data.content || []);
        setTotalElements(data.totalElements || 0);
      }
    } catch (err) {
      console.error('Error fetching maintenance records', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (formData) => {
    setSubmitLoading(true);
    try {
      if (selectedRecord) {
        await api.put(`/maintenance-records/${selectedRecord.id}`, formData);
        showNotification('Maintenance service updated successfully!', 'success');
      } else {
        await api.post('/maintenance-records', formData);
        showNotification('Maintenance service created successfully!', 'success');
      }
      setModalOpen(false);
      setSelectedRecord(null);
      fetchRecords();
    } catch (err) {
      console.error('Failed to save maintenance record', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedRecord) return;
    setSubmitLoading(true);
    try {
      await api.delete(`/maintenance-records/${selectedRecord.id}`);
      showNotification('Maintenance record deleted successfully!', 'success');
      setDeleteDialogOpen(false);
      setSelectedRecord(null);
      fetchRecords();
    } catch (err) {
      console.error('Failed to delete maintenance record', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const filteredRecords = records.filter((r) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const desc = r.description?.toLowerCase() || '';
    const mech = r.performedBy?.toLowerCase() || '';
    const plate = r.vehicle?.licensePlate?.toLowerCase() || '';
    const type = r.serviceType?.toLowerCase() || '';
    return desc.includes(q) || mech.includes(q) || plate.includes(q) || type.includes(q);
  });

  const columns = [
    { field: 'id', headerName: 'ID', width: 60 },
    {
      field: 'serviceDate',
      headerName: 'Service Date',
      minWidth: 160,
      renderCell: (row) =>
        row.serviceDate ? new Date(row.serviceDate).toLocaleString() : 'N/A',
    },
    {
      field: 'vehicle',
      headerName: 'Vehicle',
      minWidth: 160,
      renderCell: (row) =>
        row.vehicle ? `${row.vehicle.make} (${row.vehicle.licensePlate})` : 'N/A',
    },
    {
      field: 'serviceType',
      headerName: 'Service Category',
      minWidth: 170,
      renderCell: (row) => (
        <Chip
          label={row.serviceType?.replace('_', ' ') || 'SERVICE'}
          size="small"
          sx={{
            bgcolor: 'rgba(139, 92, 246, 0.15)',
            color: '#a78bfa',
            fontWeight: 700,
            fontSize: '0.75rem',
          }}
        />
      ),
    },
    {
      field: 'cost',
      headerName: 'Service Cost',
      minWidth: 130,
      renderCell: (row) => (
        <Typography variant="body2" sx={{ fontWeight: 800, color: '#ef4444' }}>
          ${(row.cost || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </Typography>
      ),
    },
    {
      field: 'performedBy',
      headerName: 'Service Provider',
      minWidth: 160,
      renderCell: (row) => row.performedBy || 'Self / In-house',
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
      minWidth: 140,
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
          {isManagerOrAdmin && (
            <Tooltip title="Edit Service">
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
          )}
          {isAdmin && (
            <Tooltip title="Delete Service">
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
        title="Vehicle Maintenance & Repairs"
        subtitle="Manage routine servicing, engine diagnostics, parts replacement, and repair costs"
        action={
          isManagerOrAdmin ? (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => {
                setSelectedRecord(null);
                setModalOpen(true);
              }}
            >
              Schedule Service
            </Button>
          ) : null
        }
      />

      <Paper sx={{ p: 2, mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          placeholder="Search description, mechanic or plate..."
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
            setVehicleFilter('');
            setPage(0);
          }}
          sx={{ minWidth: 160 }}
        >
          <MenuItem value="">All Statuses</MenuItem>
          <MenuItem value="SCHEDULED">Scheduled</MenuItem>
          <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
          <MenuItem value="COMPLETED">Completed</MenuItem>
        </TextField>

        <TextField
          select
          label="Filter Vehicle"
          value={vehicleFilter}
          onChange={(e) => {
            setVehicleFilter(e.target.value);
            setStatusFilter('');
            setPage(0);
          }}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">All Vehicles</MenuItem>
          {vehicles.map((v) => (
            <MenuItem key={v.id} value={v.id}>
              {v.make} ({v.licensePlate})
            </MenuItem>
          ))}
        </TextField>

        <IconButton onClick={fetchRecords} sx={{ color: '#94a3b8', ml: 'auto' }}>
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
        emptyMessage="No maintenance service records found"
      />

      <MaintenanceModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedRecord}
        vehicles={vehicles}
        loading={submitLoading}
      />

      {/* Details Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc' }}>Maintenance Work Details</DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          {selectedRecord && (
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Target Vehicle</Typography>
                <Typography variant="body1" sx={{ fontWeight: 700, color: '#3b82f6' }}>
                  {selectedRecord.vehicle ? `${selectedRecord.vehicle.make} (${selectedRecord.vehicle.licensePlate})` : 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Status</Typography>
                <Box sx={{ mt: 0.5 }}>
                  <StatusChip status={selectedRecord.status} />
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Category</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedRecord.serviceType?.replace('_', ' ')}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Service Cost</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#ef4444' }}>${selectedRecord.cost?.toFixed(2)}</Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Service Provider</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedRecord.performedBy || 'N/A'}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Service Date</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {selectedRecord.serviceDate ? new Date(selectedRecord.serviceDate).toLocaleString() : 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Next Due Date</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {selectedRecord.nextServiceDueDate ? new Date(selectedRecord.nextServiceDueDate).toLocaleString() : 'N/A'}
                </Typography>
              </Grid>
              {selectedRecord.description && (
                <Grid item xs={12}>
                  <Typography variant="caption" sx={{ color: '#94a3b8' }}>Service Work Description</Typography>
                  <Typography variant="body2" sx={{ color: '#cbd5e1', mt: 0.5 }}>
                    {selectedRecord.description}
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
        title="Delete Maintenance Record"
        content="Are you sure you want to delete this maintenance service record?"
        loading={submitLoading}
      />
    </Box>
  );
};

export default Maintenance;
