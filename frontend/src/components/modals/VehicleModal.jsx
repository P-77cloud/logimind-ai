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
  licensePlate: '',
  make: '',
  model: '',
  year: new Date().getFullYear(),
  vin: '',
  fuelType: 'DIESEL',
  capacityTons: 10.0,
  currentMileage: 15000,
  status: 'AVAILABLE',
};

const VehicleModal = ({ open, onClose, onSubmit, initialData = null, loading = false }) => {
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (initialData) {
      setFormData({
        licensePlate: initialData.licensePlate || '',
        make: initialData.make || '',
        model: initialData.model || '',
        year: initialData.year || new Date().getFullYear(),
        vin: initialData.vin || '',
        fuelType: initialData.fuelType || 'DIESEL',
        capacityTons: initialData.capacityTons !== undefined ? initialData.capacityTons : 0,
        currentMileage: initialData.currentMileage !== undefined ? initialData.currentMileage : 0,
        status: initialData.status || 'AVAILABLE',
      });
    } else {
      setFormData(initialForm);
    }
  }, [initialData, open]);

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
      year: Number(formData.year),
      capacityTons: Number(formData.capacityTons),
      currentMileage: Number(formData.currentMileage),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc' }}>
          {initialData ? 'Edit Vehicle Asset' : 'Add New Vehicle Asset'}
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="License Plate"
                name="licensePlate"
                value={formData.licensePlate}
                onChange={handleChange}
                required
                placeholder="e.g. FLT-8842"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Make / Manufacturer"
                name="make"
                value={formData.make}
                onChange={handleChange}
                required
                placeholder="e.g. Volvo, Scania, Freightliner"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Model"
                name="model"
                value={formData.model}
                onChange={handleChange}
                required
                placeholder="e.g. FH16, VNL 860"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Manufacture Year"
                name="year"
                value={formData.year}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="VIN (Vehicle Identification Number)"
                name="vin"
                value={formData.vin}
                onChange={handleChange}
                placeholder="e.g. 1HGCR2F83HA000000"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Fuel Type"
                name="fuelType"
                value={formData.fuelType}
                onChange={handleChange}
                required
              >
                <MenuItem value="DIESEL">Diesel</MenuItem>
                <MenuItem value="PETROL">Petrol</MenuItem>
                <MenuItem value="ELECTRIC">Electric</MenuItem>
                <MenuItem value="HYBRID">Hybrid</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Vehicle Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                <MenuItem value="AVAILABLE">Available</MenuItem>
                <MenuItem value="IN_USE">In Use</MenuItem>
                <MenuItem value="UNDER_MAINTENANCE">Under Maintenance</MenuItem>
                <MenuItem value="DECOMMISSIONED">Decommissioned</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Capacity (Tons)"
                name="capacityTons"
                value={formData.capacityTons}
                onChange={handleChange}
                inputProps={{ min: 0, step: 0.1 }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Current Mileage (km)"
                name="currentMileage"
                value={formData.currentMileage}
                onChange={handleChange}
                inputProps={{ min: 0 }}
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
            {initialData ? 'Update Vehicle' : 'Create Vehicle'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default VehicleModal;
