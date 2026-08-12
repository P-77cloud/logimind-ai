import React from 'react';
import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';

const MetricCard = ({ title, value, icon: Icon, color = '#3b82f6', subtitle, onClick }) => {
  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': onClick
          ? {
              transform: 'translateY(-4px)',
              boxShadow: `0 12px 24px -10px ${color}40`,
              borderColor: `${color}66`,
            }
          : {
              boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
            },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: -20,
          right: -20,
          width: 100,
          height: 100,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${color}20 0%, rgba(0,0,0,0) 70%)`,
          pointerEvents: 'none',
        }}
      />
      <CardContent sx={{ p: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {title}
          </Typography>
          <Avatar
            sx={{
              bgcolor: `${color}1A`,
              color: color,
              width: 44,
              height: 44,
              borderRadius: 2.5,
              border: `1px solid ${color}33`,
            }}
          >
            {Icon && <Icon sx={{ fontSize: 24 }} />}
          </Avatar>
        </Box>
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#f8fafc', mb: 0.5 }}>
          {value}
        </Typography>
        {subtitle && (
          <Typography variant="caption" sx={{ color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 0.5 }}>
            {subtitle}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default MetricCard;
