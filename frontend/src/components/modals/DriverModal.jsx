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
  userId: '',
  licenseNumber: '',
  licenseCategory: 'Class A Commercial',
  experienceYears: 5,
  status: 'AVAILABLE',
  rating: 4.8,
};

const DriverModal = ({ open, onClose, onSubmit, initialData = null, users = [], loading = false }) => {
  const [formData, setFormData] = useState(initialForm);
  const [useCustomUserId, setUseCustomUserId] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        userId: initialData.user?.id || initialData.userId || '',
        licenseNumber: initialData.licenseNumber || '',
        licenseCategory: initialData.licenseCategory || '',
        experienceYears: initialData.experienceYears !== undefined ? initialData.experienceYears : 0,
        status: initialData.status || 'AVAILABLE',
        rating: initialData.rating !== undefined ? initialData.rating : 5.0,
      });
    } else {
      const defaultUserId = users.length > 0 ? users[0].id : '';
      setFormData({
        ...initialForm,
        licenseNumber: `DL-${Math.floor(100000 + Math.random() * 900000)}`,
        userId: defaultUserId,
      });
    }
  }, [initialData, open, users]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.userId || !formData.licenseNumber) return;
    onSubmit({
      userId: Number(formData.userId),
      licenseNumber: formData.licenseNumber.trim(),
      licenseCategory: formData.licenseCategory ? formData.licenseCategory.trim() : 'Class A',
      experienceYears: Number(formData.experienceYears || 0),
      status: formData.status || 'AVAILABLE',
      rating: Number(formData.rating || 5.0),
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc', fontSize: '1.25rem' }}>
          {initialData ? 'Edit Driver Record' : 'Add New Driver'}
        </DialogTitle>

        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          <Grid container spacing={2.5} sx={{ mt: 0.2 }}>
            <Grid item xs={12}>
              {users.length > 0 && !useCustomUserId ? (
                <TextField
                  select
                  fullWidth
                  label="Select User Account"
                  name="userId"
                  value={formData.userId}
                  onChange={handleChange}
                  required
                  disabled={!!initialData}
                  helperText="Link this driver record to an active platform user account"
                >
                  {users.map((u) => (
                    <MenuItem key={u.id} value={u.id}>
                      {u.firstName ? `${u.firstName} ${u.lastName}` : u.username} ({u.email}) — ID: {u.id}
                    </MenuItem>
                  ))}
                </TextField>
              ) : (
                <TextField
                  fullWidth
                  type="number"
                  label="User ID"
                  name="userId"
                  value={formData.userId}
                  onChange={handleChange}
                  required
                  disabled={!!initialData}
                  placeholder="Enter User ID (e.g. 1)"
                  helperText="User ID associated with this driver record"
                />
              )}

              {users.length > 0 && !initialData && (
                <Box sx={{ mt: 0.5, textAlign: 'right' }}>
                  <Button
                    size="small"
                    onClick={() => setUseCustomUserId(!useCustomUserId)}
                    sx={{ fontSize: '0.75rem', color: '#60a5fa' }}
                  >
                    {useCustomUserId ? 'Select from Users List' : 'Enter User ID Manually'}
                  </Button>
                </Box>
              )}
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="License Number"
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleChange}
                required
                placeholder="e.g. DL-884920"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="License Category"
                name="licenseCategory"
                value={formData.licenseCategory}
                onChange={handleChange}
                placeholder="e.g. Class A, Heavy Truck"
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                type="number"
                label="Experience (Years)"
                name="experienceYears"
                value={formData.experienceYears}
                onChange={handleChange}
                inputProps={{ min: 0 }}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                select
                fullWidth
                label="Driver Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                required
              >
                <MenuItem value="AVAILABLE">Available</MenuItem>
                <MenuItem value="ON_TRIP">On Trip</MenuItem>
                <MenuItem value="OFF_DUTY">Off Duty</MenuItem>
                <MenuItem value="SUSPENDED">Suspended</MenuItem>
              </TextField>
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                type="number"
                label="Rating (1.0 - 5.0)"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                inputProps={{ min: 1, max: 5, step: 0.1 }}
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
            sx={{
              px: 3,
              fontWeight: 700,
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
            }}
          >
            {initialData ? 'Update Driver' : 'Create Driver'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default DriverModal;
