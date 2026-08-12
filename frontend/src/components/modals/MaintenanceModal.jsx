import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Grid,
  CircularProgress,
} from '@mui/material';

const initialForm = {
  vehicleId: '',
  serviceDate: new Date().toISOString().slice(0, 16),
  serviceType: 'ROUTINE_SERVICE',
  description: '',
  cost: 250.0,
  performedBy: 'Fleet Auto Service Ltd.',
  nextServiceDueDate: '',
  status: 'SCHEDULED',
};

const MaintenanceModal = ({ open, onClose, onSubmit, initialData = null, vehicles = [], loading = false }) => {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (initialData) {
      setFormData({
        vehicleId: initialData.vehicle?.id || initialData.vehicleId || '',
        serviceDate: initialData.serviceDate ? new Date(initialData.serviceDate).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16),
        serviceType: initialData.serviceType || 'ROUTINE_SERVICE',
        description: initialData.description || '',
        cost: initialData.cost !== undefined ? initialData.cost : 0,
        performedBy: initialData.performedBy || '',
        nextServiceDueDate: initialData.nextServiceDueDate ? new Date(initialData.nextServiceDueDate).toISOString().slice(0, 16) : '',
        status: initialData.status || 'SCHEDULED',
      });
    } else {
      setFormData({
        ...initialForm,
        vehicleId: vehicles.length > 0 ? vehicles[0].id : '',
      });
    }
  }, [initialData, open, vehicles]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      vehicleId: Number(formData.vehicleId),
      cost: Number(formData.cost),
      serviceDate: formData.serviceDate ? new Date(formData.serviceDate).toISOString() : new Date().toISOString(),
      nextServiceDueDate: formData.nextServiceDueDate ? new Date(formData.nextServiceDueDate).toISOString() : null,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc' }}>
          {initialData ? 'Edit Maintenance Service' : 'Schedule Maintenance Service'}
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Target Vehicle"
                name="vehicleId"
                value={formData.vehicleId}
                onChange={handleChange}
                required
              >
                {vehicles.map((v) => (
                  <MenuItem key={v.id} value={v.id}>
                    {v.make} {v.model} ({v.licensePlate})
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Maintenance Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                <MenuItem value="SCHEDULED">Scheduled</MenuItem>
                <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
                <MenuItem value="COMPLETED">Completed</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Service Category"
                name="serviceType"
                value={formData.serviceType}
                onChange={handleChange}
                required
              >
                <MenuItem value="ROUTINE_SERVICE">Routine Service</MenuItem>
                <MenuItem value="ENGINE_REPAIR">Engine Repair</MenuItem>
                <MenuItem value="TIRE_REPLACEMENT">Tire Replacement</MenuItem>
                <MenuItem value="BRAKE_INSPECTION">Brake Inspection</MenuItem>
                <MenuItem value="EMERGENCY_REPAIR">Emergency Repair</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="datetime-local"
                label="Service Date & Time"
                name="serviceDate"
                value={formData.serviceDate}
                onChange={handleChange}
                required
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Service Cost ($)"
                name="cost"
                value={formData.cost}
                onChange={handleChange}
                required
                inputProps={{ min: 0, step: 0.01 }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Service Provider / Mechanic"
                name="performedBy"
                value={formData.performedBy}
                onChange={handleChange}
                placeholder="e.g. Master Tech Workshop"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="datetime-local"
                label="Next Recommended Service Date"
                name="nextServiceDueDate"
                value={formData.nextServiceDueDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Service Description & Work Performed"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe diagnostics, oil changes, part replacements, or issues identified..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={onClose} disabled={loading} color="inherit">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={18} color="inherit" /> : null}
          >
            {initialData ? 'Update Record' : 'Save Record'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default MaintenanceModal;
