import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Avatar,
  Link,
  CircularProgress,
  Divider,
  Chip,
  Container,
} from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import KeyIcon from '@mui/icons-material/Key';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!usernameOrEmail || !password) return;
    const result = await login(usernameOrEmail, password);
    if (result.success) {
      navigate('/dashboard');
    }
  };

  const handleQuickLogin = (user, pass) => {
    setUsernameOrEmail(user);
    setPassword(pass);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'radial-gradient(circle at 50% 20%, #1e293b 0%, #0b0f19 80%)',
        py: 4,
        px: 2,
      }}
    >
      <Container maxWidth="xs">
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <Avatar
            sx={{
              width: 56,
              height: 56,
              margin: '0 auto 12px auto',
              background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
              boxShadow: '0 8px 24px rgba(59, 130, 246, 0.4)',
            }}
          >
            <AutoAwesomeIcon sx={{ fontSize: 32, color: '#ffffff' }} />
          </Avatar>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#f8fafc', letterSpacing: '-0.02em' }}>
            LogiMind <Box component="span" sx={{ color: '#06b6d4' }}>AI</Box>
          </Typography>
          <Typography variant="subtitle1" sx={{ color: '#94a3b8', mt: 0.5, fontSize: '0.9rem' }}>
            Smart Fleet Intelligence Platform
          </Typography>
        </Box>

        <Card
          sx={{
            p: 1,
            backgroundColor: 'rgba(19, 27, 46, 0.85)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            borderRadius: 4,
          }}
        >
          <CardContent>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, color: '#f8fafc' }}>
              Welcome back
            </Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8', mb: 3 }}>
              Enter your credentials to access the fleet dashboard
            </Typography>

            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Username or Email"
                value={usernameOrEmail}
                onChange={(e) => setUsernameOrEmail(e.target.value)}
                required
                sx={{ mb: 2 }}
                autoComplete="username"
              />

              <TextField
                fullWidth
                type="password"
                label="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                sx={{ mb: 3 }}
                autoComplete="current-password"
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <LockOutlinedIcon />}
                sx={{
                  py: 1.4,
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  borderRadius: 2.5,
                  background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                }}
              >
                {loading ? 'Authenticating...' : 'Sign In to Dashboard'}
              </Button>
            </form>

            <Divider sx={{ my: 3, borderColor: 'rgba(255, 255, 255, 0.08)' }}>
              <Typography variant="caption" sx={{ color: '#64748b', fontWeight: 600 }}>
                QUICK DEMO ACCOUNTS
              </Typography>
            </Divider>

            <Box sx={{ display: 'flex', gap: 1 }}>
              <Chip
                icon={<KeyIcon sx={{ fontSize: '14px !important' }} />}
                label="Admin: admin / admin123"
                onClick={() => handleQuickLogin('admin', 'admin123')}
                clickable
                sx={{
                  flex: 1,
                  py: 2,
                  bgcolor: 'rgba(59, 130, 246, 0.1)',
                  color: '#60a5fa',
                  border: '1px solid rgba(59, 130, 246, 0.3)',
                  fontSize: '0.75rem',
                }}
              />
              <Chip
                icon={<KeyIcon sx={{ fontSize: '14px !important' }} />}
                label="Manager: manager / manager123"
                onClick={() => handleQuickLogin('manager', 'manager123')}
                clickable
                sx={{
                  flex: 1,
                  py: 2,
                  bgcolor: 'rgba(6, 182, 212, 0.1)',
                  color: '#22d3ee',
                  border: '1px solid rgba(6, 182, 212, 0.3)',
                  fontSize: '0.75rem',
                }}
              />
            </Box>

            <Box sx={{ textAlign: 'center', mt: 3 }}>
              <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                Don't have an account?{' '}
                <Link
                  component={RouterLink}
                  to="/register"
                  sx={{ color: '#60a5fa', fontWeight: 700, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                >
                  Create one now
                </Link>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Login;
