import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid,
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Avatar,
  Paper,
  Button,
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import RouteIcon from '@mui/icons-material/Route';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';
import BuildIcon from '@mui/icons-material/Build';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from 'recharts';

import PageHeader from '../components/common/PageHeader';
import MetricCard from '../components/common/MetricCard';
import StatusChip from '../components/common/StatusChip';
import DataTable from '../components/common/DataTable';
import api from '../api/axiosConfig';

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    driversCount: 0,
    vehiclesCount: 0,
    tripsCount: 0,
    fuelCount: 0,
    maintenanceCount: 0,
    totalFuelExpense: 0,
    totalMaintenanceExpense: 0,
  });

  const [vehicleStats, setVehicleStats] = useState([]);
  const [tripStats, setTripStats] = useState([]);
  const [recentTrips, setRecentTrips] = useState([]);
  const [recentMaintenance, setRecentMaintenance] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [driversRes, vehiclesRes, tripsRes, fuelRes, maintRes] = await Promise.allSettled([
        api.get('/drivers?size=100'),
        api.get('/vehicles?size=100'),
        api.get('/trips?size=10'),
        api.get('/fuel-records?size=100'),
        api.get('/maintenance-records?size=100'),
      ]);

      const drivers = driversRes.status === 'fulfilled' ? driversRes.value.data.data?.content || [] : [];
      const vehicles = vehiclesRes.status === 'fulfilled' ? vehiclesRes.value.data.data?.content || [] : [];
      const trips = tripsRes.status === 'fulfilled' ? tripsRes.value.data.data?.content || [] : [];
      const fuel = fuelRes.status === 'fulfilled' ? fuelRes.value.data.data?.content || [] : [];
      const maint = maintRes.status === 'fulfilled' ? maintRes.value.data.data?.content || [] : [];

      const driversTotal = driversRes.status === 'fulfilled' ? driversRes.value.data.data?.totalElements || drivers.length : 0;
      const vehiclesTotal = vehiclesRes.status === 'fulfilled' ? vehiclesRes.value.data.data?.totalElements || vehicles.length : 0;
      const tripsTotal = tripsRes.status === 'fulfilled' ? tripsRes.value.data.data?.totalElements || trips.length : 0;
      const fuelTotal = fuelRes.status === 'fulfilled' ? fuelRes.value.data.data?.totalElements || fuel.length : 0;
      const maintTotal = maintRes.status === 'fulfilled' ? maintRes.value.data.data?.totalElements || maint.length : 0;

      const fuelExpense = fuel.reduce((acc, curr) => acc + (curr.totalCost || 0), 0);
      const maintExpense = maint.reduce((acc, curr) => acc + (curr.cost || 0), 0);

      setMetrics({
        driversCount: driversTotal,
        vehiclesCount: vehiclesTotal,
        tripsCount: tripsTotal,
        fuelCount: fuelTotal,
        maintenanceCount: maintTotal,
        totalFuelExpense: fuelExpense,
        totalMaintenanceExpense: maintExpense,
      });

      // Compute Vehicle Status chart data
      const vStatusCounts = vehicles.reduce((acc, v) => {
        const s = v.status || 'AVAILABLE';
        acc[s] = (acc[s] || 0) + 1;
        return acc;
      }, {});

      setVehicleStats([
        { name: 'Available', value: vStatusCounts.AVAILABLE || 0, color: '#10b981' },
        { name: 'In Use', value: vStatusCounts.IN_USE || 0, color: '#3b82f6' },
        { name: 'Maintenance', value: vStatusCounts.UNDER_MAINTENANCE || 0, color: '#f97316' },
        { name: 'Decommissioned', value: vStatusCounts.DECOMMISSIONED || 0, color: '#64748b' },
      ].filter((item) => item.value > 0 || vehicles.length === 0));

      // Compute Trip Status chart data
      const tStatusCounts = trips.reduce((acc, t) => {
        const s = t.status || 'PLANNED';
        acc[s] = (acc[s] || 0) + 1;
        return acc;
      }, {});

      setTripStats([
        { name: 'Planned', count: tStatusCounts.PLANNED || 0, fill: '#8b5cf6' },
        { name: 'In Progress', count: tStatusCounts.IN_PROGRESS || 0, fill: '#06b6d4' },
        { name: 'Completed', count: tStatusCounts.COMPLETED || 0, fill: '#10b981' },
        { name: 'Cancelled', count: tStatusCounts.CANCELLED || 0, fill: '#64748b' },
      ]);

      setRecentTrips(trips.slice(0, 5));
      setRecentMaintenance(maint.slice(0, 5));
    } catch (err) {
      console.error('Failed to load dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  const tripColumns = [
    { field: 'tripNumber', headerName: 'Trip Code', minWidth: 120 },
    {
      field: 'route',
      headerName: 'Route',
      minWidth: 200,
      renderCell: (row) => `${row.startLocation || 'N/A'} → ${row.endLocation || 'N/A'}`,
    },
    {
      field: 'vehicle',
      headerName: 'Vehicle',
      minWidth: 140,
      renderCell: (row) => row.vehicle ? `${row.vehicle.make} (${row.vehicle.licensePlate})` : 'Unassigned',
    },
    {
      field: 'status',
      headerName: 'Status',
      minWidth: 130,
      renderCell: (row) => <StatusChip status={row.status} />,
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Fleet Command Dashboard"
        subtitle="Real-time telematics, asset status summary, and operational intelligence"
      />

      {/* KPI Metric Cards */}
      <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
        <Grid item xs={12} sm={6} md={2.4}>
          <MetricCard
            title="Total Drivers"
            value={metrics.driversCount}
            icon={PeopleIcon}
            color="#3b82f6"
            subtitle="Active fleet personnel"
            onClick={() => navigate('/drivers')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <MetricCard
            title="Total Vehicles"
            value={metrics.vehiclesCount}
            icon={LocalShippingIcon}
            color="#06b6d4"
            subtitle="Registered assets"
            onClick={() => navigate('/vehicles')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <MetricCard
            title="Total Trips"
            value={metrics.tripsCount}
            icon={RouteIcon}
            color="#8b5cf6"
            subtitle="Dispatched routes"
            onClick={() => navigate('/trips')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <MetricCard
            title="Fuel Expense"
            value={`$${metrics.totalFuelExpense.toLocaleString()}`}
            icon={LocalGasStationIcon}
            color="#f59e0b"
            subtitle={`${metrics.fuelCount} refueling records`}
            onClick={() => navigate('/fuel-records')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={2.4}>
          <MetricCard
            title="Maintenance Cost"
            value={`$${metrics.totalMaintenanceExpense.toLocaleString()}`}
            icon={BuildIcon}
            color="#ef4444"
            subtitle={`${metrics.maintenanceCount} service logs`}
            onClick={() => navigate('/maintenance')}
          />
        </Grid>
      </Grid>

      {/* Visual Analytics Section */}
      <Grid container spacing={3} sx={{ mb: 3.5 }}>
        {/* Vehicle Status Distribution Pie Chart */}
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#f8fafc' }}>
              Vehicle Fleet Readiness
            </Typography>
            <Typography variant="caption" sx={{ color: '#94a3b8', mb: 2, display: 'block' }}>
              Current operational state of vehicle assets
            </Typography>
            <Box sx={{ width: '100%', height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={vehicleStats.length ? vehicleStats : [{ name: 'No Vehicles', value: 1, color: '#334155' }]}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {vehicleStats.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: '#131b2e', borderColor: 'rgba(255,255,255,0.1)', borderRadius: 8 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap', mt: 1 }}>
              {vehicleStats.map((st) => (
                <Box key={st.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                  <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: st.color }} />
                  <Typography variant="caption" sx={{ color: '#94a3b8', fontWeight: 600 }}>
                    {st.name} ({st.value})
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* Trip Dispatch Overview Bar Chart */}
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#f8fafc' }}>
              Trip Status & Operations Breakdown
            </Typography>
            <Typography variant="caption" sx={{ color: '#94a3b8', mb: 2, display: 'block' }}>
              Distribution of planned, active, and completed transport trips
            </Typography>
            <Box sx={{ width: '100%', height: 260 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tripStats} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#131b2e', borderColor: 'rgba(255,255,255,0.1)', borderRadius: 8 }}
                  />
                  <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                    {tripStats.map((entry, index) => (
                      <Cell key={`bar-cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Recent Trips & Activity Table */}
      <Paper sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#f8fafc' }}>
            Recent Dispatch Operations
          </Typography>
          <Button
            size="small"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate('/trips')}
            sx={{ color: '#60a5fa', fontWeight: 600 }}
          >
            View All Trips
          </Button>
        </Box>
        <DataTable
          columns={tripColumns}
          rows={recentTrips}
          loading={loading}
          emptyMessage="No recent trip dispatches"
        />
      </Paper>
    </Box>
  );
};

export default Dashboard;
