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
import UserModal from '../components/modals/UserModal';
import ConfirmDialog from '../components/common/ConfirmDialog';
import api from '../api/axiosConfig';
import { useNotification } from '../context/NotificationContext';
import { useAuth } from '../context/AuthContext';

const Users = () => {
  const { user: currentUser } = useAuth();
  const { showNotification } = useNotification();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalElements, setTotalElements] = useState(0);

  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');

  // Modals state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const isAdmin = currentUser?.role === 'ADMIN';

  useEffect(() => {
    fetchUsers();
  }, [page, rowsPerPage, roleFilter]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      let endpoint = `/users?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      if (roleFilter) {
        endpoint = `/users/role/${roleFilter}?page=${page}&size=${rowsPerPage}&sort=id,desc`;
      }
      const response = await api.get(endpoint);
      const data = response.data?.data;
      if (data) {
        setUsers(data.content || []);
        setTotalElements(data.totalElements || 0);
      }
    } catch (err) {
      console.error('Error fetching users', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOrUpdate = async (formData) => {
    setSubmitLoading(true);
    try {
      if (selectedUser) {
        await api.put(`/users/${selectedUser.id}`, formData);
        showNotification('User updated successfully!', 'success');
      } else {
        await api.post('/users', formData);
        showNotification('User created successfully!', 'success');
      }
      setModalOpen(false);
      setSelectedUser(null);
      fetchUsers();
    } catch (err) {
      console.error('Failed to save user', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedUser) return;
    setSubmitLoading(true);
    try {
      await api.delete(`/users/${selectedUser.id}`);
      showNotification('User deleted successfully!', 'success');
      setDeleteDialogOpen(false);
      setSelectedUser(null);
      fetchUsers();
    } catch (err) {
      console.error('Failed to delete user', err);
    } finally {
      setSubmitLoading(false);
    }
  };

  const filteredUsers = users.filter((u) => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    const username = u.username?.toLowerCase() || '';
    const email = u.email?.toLowerCase() || '';
    const name = `${u.firstName || ''} ${u.lastName || ''}`.toLowerCase();
    return username.includes(q) || email.includes(q) || name.includes(q);
  });

  const columns = [
    { field: 'id', headerName: 'ID', width: 60 },
    {
      field: 'username',
      headerName: 'Username',
      minWidth: 140,
      renderCell: (row) => (
        <Typography variant="body2" sx={{ fontWeight: 800, color: '#f8fafc' }}>
          {row.username}
        </Typography>
      ),
    },
    {
      field: 'fullName',
      headerName: 'Full Name',
      minWidth: 160,
      renderCell: (row) => `${row.firstName || ''} ${row.lastName || ''}`.trim() || 'N/A',
    },
    { field: 'email', headerName: 'Email Address', minWidth: 200 },
    {
      field: 'role',
      headerName: 'Role',
      minWidth: 130,
      renderCell: (row) => <StatusChip status={row.role} />,
    },
    {
      field: 'enabled',
      headerName: 'Status',
      minWidth: 120,
      renderCell: (row) => (
        <Chip
          label={row.enabled ? 'Enabled' : 'Disabled'}
          size="small"
          sx={{
            bgcolor: row.enabled ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
            color: row.enabled ? '#10b981' : '#ef4444',
            fontWeight: 700,
          }}
        />
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      minWidth: 130,
      align: 'right',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="View Profile">
            <IconButton
              size="small"
              onClick={() => {
                setSelectedUser(row);
                setViewDialogOpen(true);
              }}
              sx={{ color: '#60a5fa' }}
            >
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          {isAdmin && (
            <>
              <Tooltip title="Edit User">
                <IconButton
                  size="small"
                  onClick={() => {
                    setSelectedUser(row);
                    setModalOpen(true);
                  }}
                  sx={{ color: '#f59e0b' }}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete User">
                <IconButton
                  size="small"
                  onClick={() => {
                    setSelectedUser(row);
                    setDeleteDialogOpen(true);
                  }}
                  sx={{ color: '#ef4444' }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </>
          )}
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Platform Users & Access Control"
        subtitle="Manage user accounts, security roles (Admin, Manager, Driver), and access states"
        action={
          isAdmin ? (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => {
                setSelectedUser(null);
                setModalOpen(true);
              }}
            >
              Create User
            </Button>
          ) : null
        }
      />

      <Paper sx={{ p: 2, mb: 3, display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <TextField
          placeholder="Search username, email or name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ minWidth: 280 }}
          InputProps={{
            startAdornment: <SearchIcon sx={{ color: '#94a3b8', mr: 1, fontSize: 20 }} />,
          }}
        />

        <TextField
          select
          label="Filter Role"
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setPage(0);
          }}
          sx={{ minWidth: 180 }}
        >
          <MenuItem value="">All Roles</MenuItem>
          <MenuItem value="ADMIN">Admin</MenuItem>
          <MenuItem value="MANAGER">Manager</MenuItem>
          <MenuItem value="DRIVER">Driver</MenuItem>
        </TextField>

        <IconButton onClick={fetchUsers} sx={{ color: '#94a3b8', ml: 'auto' }}>
          <RefreshIcon />
        </IconButton>
      </Paper>

      <DataTable
        columns={columns}
        rows={filteredUsers}
        loading={loading}
        page={page}
        rowsPerPage={rowsPerPage}
        totalElements={totalElements}
        onPageChange={(e, newPage) => setPage(newPage)}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
        emptyMessage="No platform users found"
      />

      <UserModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedUser}
        loading={submitLoading}
      />

      {/* Details Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 700, color: '#f8fafc' }}>User Account Info</DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(255,255,255,0.08)' }}>
          {selectedUser && (
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Username</Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, color: '#f8fafc' }}>{selectedUser.username}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Role</Typography>
                <Box sx={{ mt: 0.5 }}>
                  <StatusChip status={selectedUser.role} />
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Email Address</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedUser.email}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>First Name</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedUser.firstName || 'N/A'}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Last Name</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedUser.lastName || 'N/A'}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Phone Number</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{selectedUser.phoneNumber || 'N/A'}</Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>Enabled</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600, color: selectedUser.enabled ? '#10b981' : '#ef4444' }}>
                  {selectedUser.enabled ? 'Active' : 'Inactive'}
                </Typography>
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
        title="Delete User Account"
        content={`Are you sure you want to delete user account "${selectedUser?.username}"?`}
        loading={submitLoading}
      />
    </Box>
  );
};

export default Users;
