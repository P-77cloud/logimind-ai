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
  tripNumber: '',
  driverId: '',
  vehicleId: '',
  startLocation: '',
  endLocation: '',
  scheduledStartTime: new Date().toISOString().slice(0, 16),
  distanceKm: 120.5,
  status: 'PLANNED',
  notes: '',
};

const TripModal = ({ open, onClose, onSubmit, initialData = null, drivers = [], vehicles = [], loading = false }) => {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (initialData) {
      setFormData({
        tripNumber: initialData.tripNumber || '',
        driverId: initialData.driver?.id || initialData.driverId || '',
        vehicleId: initialData.vehicle?.id || initialData.vehicleId || '',
        startLocation: initialData.startLocation || '',
        endLocation: initialData.endLocation || '',
        scheduledStartTime: initialData.scheduledStartTime ? new Date(initialData.scheduledStartTime).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16),
        distanceKm: initialData.distanceKm !== undefined ? initialData.distanceKm : 0,
        status: initialData.status || 'PLANNED',
        notes: initialData.notes || '',
      });
    } else {
      setFormData({
        ...initialForm,
        tripNumber: `TRP-${Math.floor(100000 + Math.random() * 900000)}`,
        driverId: drivers.length > 0 ? drivers[0].id : '',
        vehicleId: vehicles.length > 0 ? vehicles[0].id : '',
      });
    }
  }, [initialData, open, drivers, vehicles]);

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
      driverId: formData.driverId ? Number(formData.driverId) : null,
      vehicleId: formData.vehicleId ? Number(formData.vehicleId) : null,
      distanceKm: formData.distanceKm ? Number(formData.distanceKm) : null,
      scheduledStartTime: formData.scheduledStartTime ? new Date(formData.scheduledStartTime).toISOString() : null,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc' }}>
          {initialData ? 'Edit Dispatch Trip' : 'Schedule New Trip'}
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Trip Number / Code"
                name="tripNumber"
                value={formData.tripNumber}
                onChange={handleChange}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                <MenuItem value="PLANNED">Planned</MenuItem>
                <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
                <MenuItem value="COMPLETED">Completed</MenuItem>
                <MenuItem value="CANCELLED">Cancelled</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Assigned Driver"
                name="driverId"
                value={formData.driverId}
                onChange={handleChange}
              >
                <MenuItem value="">Unassigned</MenuItem>
                {drivers.map((d) => (
                  <MenuItem key={d.id} value={d.id}>
                    {d.user ? `${d.user.firstName} ${d.user.lastName} (${d.licenseNumber})` : `Driver #${d.id}`}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Assigned Vehicle"
                name="vehicleId"
                value={formData.vehicleId}
                onChange={handleChange}
              >
                <MenuItem value="">Unassigned</MenuItem>
                {vehicles.map((v) => (
                  <MenuItem key={v.id} value={v.id}>
                    {v.make} {v.model} ({v.licensePlate})
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Start Location / Depot"
                name="startLocation"
                value={formData.startLocation}
                onChange={handleChange}
                required
                placeholder="e.g. Chicago Terminal Hub"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="End Location / Destination"
                name="endLocation"
                value={formData.endLocation}
                onChange={handleChange}
                required
                placeholder="e.g. Detroit Logistics Center"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="datetime-local"
                label="Scheduled Start Time"
                name="scheduledStartTime"
                value={formData.scheduledStartTime}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Est. Distance (km)"
                name="distanceKm"
                value={formData.distanceKm}
                onChange={handleChange}
                inputProps={{ min: 0, step: 0.1 }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Trip Notes / Special Instructions"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Specify cargo detail, client contact, or route restrictions"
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
            {initialData ? 'Update Trip' : 'Dispatch Trip'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default TripModal;
