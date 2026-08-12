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
  Typography,
  Box,
} from '@mui/material';

const initialForm = {
  vehicleId: '',
  driverId: '',
  refuelDate: new Date().toISOString().slice(0, 16),
  liters: 150,
  costPerLiter: 1.85,
  odometerReading: 45200,
  gasStationLocation: 'Shell Fuel Hub, I-95',
};

const FuelRecordModal = ({ open, onClose, onSubmit, initialData = null, vehicles = [], drivers = [], loading = false }) => {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (initialData) {
      setFormData({
        vehicleId: initialData.vehicle?.id || initialData.vehicleId || '',
        driverId: initialData.driver?.id || initialData.driverId || '',
        refuelDate: initialData.refuelDate ? new Date(initialData.refuelDate).toISOString().slice(0, 16) : new Date().toISOString().slice(0, 16),
        liters: initialData.liters !== undefined ? initialData.liters : 0,
        costPerLiter: initialData.costPerLiter !== undefined ? initialData.costPerLiter : 0,
        odometerReading: initialData.odometerReading !== undefined ? initialData.odometerReading : 0,
        gasStationLocation: initialData.gasStationLocation || '',
      });
    } else {
      setFormData({
        ...initialForm,
        vehicleId: vehicles.length > 0 ? vehicles[0].id : '',
        driverId: drivers.length > 0 ? drivers[0].id : '',
      });
    }
  }, [initialData, open, vehicles, drivers]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const estimatedTotalCost = (Number(formData.liters || 0) * Number(formData.costPerLiter || 0)).toFixed(2);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      vehicleId: Number(formData.vehicleId),
      driverId: formData.driverId ? Number(formData.driverId) : null,
      liters: Number(formData.liters),
      costPerLiter: Number(formData.costPerLiter),
      odometerReading: formData.odometerReading ? Number(formData.odometerReading) : null,
      refuelDate: formData.refuelDate ? new Date(formData.refuelDate).toISOString() : new Date().toISOString(),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc' }}>
          {initialData ? 'Edit Refueling Record' : 'Log New Refueling Event'}
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Vehicle"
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
                label="Driver (Optional)"
                name="driverId"
                value={formData.driverId}
                onChange={handleChange}
              >
                <MenuItem value="">Unassigned</MenuItem>
                {drivers.map((d) => (
                  <MenuItem key={d.id} value={d.id}>
                    {d.user ? `${d.user.firstName} ${d.user.lastName}` : `Driver #${d.id}`}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="datetime-local"
                label="Refuel Date & Time"
                name="refuelDate"
                value={formData.refuelDate}
                onChange={handleChange}
                required
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="text"
                label="Gas Station Location"
                name="gasStationLocation"
                value={formData.gasStationLocation}
                onChange={handleChange}
                placeholder="e.g. Bengaluru HP, Bangalore Shell"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Volume (Liters)"
                name="liters"
                value={formData.liters}
                onChange={handleChange}
                required
                inputProps={{ min: 0.1, step: 0.1 }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Cost Per Liter ($)"
                name="costPerLiter"
                value={formData.costPerLiter}
                onChange={handleChange}
                required
                inputProps={{ min: 0.01, step: 0.01 }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Odometer Reading (km)"
                name="odometerReading"
                value={formData.odometerReading}
                onChange={handleChange}
                inputProps={{ min: 0 }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  bgcolor: 'rgba(59, 130, 246, 0.1)',
                  border: '1px dashed rgba(59, 130, 246, 0.3)',
                  textAlign: 'center',
                }}
              >
                <Typography variant="caption" sx={{ color: '#94a3b8', display: 'block' }}>
                  Calculated Total Expense
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: '#3b82f6' }}>
                  ${estimatedTotalCost}
                </Typography>
              </Box>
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
            {initialData ? 'Update Record' : 'Save Fuel Log'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default FuelRecordModal;
