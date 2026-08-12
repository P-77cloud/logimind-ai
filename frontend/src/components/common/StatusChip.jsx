import React from 'react';
import { Chip, Box } from '@mui/material';

const statusConfig = {
  // Driver Statuses
  AVAILABLE: { label: 'Available', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
  ON_TRIP: { label: 'On Trip', color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)' },
  OFF_DUTY: { label: 'Off Duty', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)' },
  SUSPENDED: { label: 'Suspended', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)' },

  // Vehicle Statuses
  IN_USE: { label: 'In Use', color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)' },
  UNDER_MAINTENANCE: { label: 'Maintenance', color: '#f97316', bg: 'rgba(249, 115, 22, 0.15)' },
  DECOMMISSIONED: { label: 'Decommissioned', color: '#64748b', bg: 'rgba(100, 116, 139, 0.15)' },

  // Trip Statuses
  PLANNED: { label: 'Planned', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)' },
  IN_PROGRESS: { label: 'In Progress', color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.15)' },
  COMPLETED: { label: 'Completed', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
  CANCELLED: { label: 'Cancelled', color: '#64748b', bg: 'rgba(100, 116, 139, 0.15)' },

  // Maintenance Statuses
  SCHEDULED: { label: 'Scheduled', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)' },

  // Roles
  ADMIN: { label: 'Admin', color: '#ec4899', bg: 'rgba(236, 72, 153, 0.15)' },
  MANAGER: { label: 'Manager', color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)' },
  DRIVER: { label: 'Driver', color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' },
};

const StatusChip = ({ status, size = 'small' }) => {
  const cfg = statusConfig[status] || {
    label: status || 'Unknown',
    color: '#94a3b8',
    bg: 'rgba(148, 163, 184, 0.15)',
  };

  return (
    <Chip
      size={size}
      label={
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            component="span"
            sx={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: cfg.color,
              boxShadow: `0 0 6px ${cfg.color}`,
            }}
          />
          {cfg.label}
        </Box>
      }
      sx={{
        backgroundColor: cfg.bg,
        color: cfg.color,
        border: `1px solid ${cfg.color}33`,
        fontWeight: 600,
        fontSize: '0.75rem',
      }}
    />
  );
};

export default StatusChip;
