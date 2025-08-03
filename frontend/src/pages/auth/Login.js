import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../api/auth';
import { 
  Box,
  TextField,
  Button,
  Typography,
  Avatar,
  CssBaseline,
  Paper
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

const containerStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  minHeight: '100vh',
  background: 'linear-gradient(to right,rgb(117, 225, 255),rgb(117, 225, 255))',
};

const paperStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '40px',
  width: '100%',
  maxWidth: '400px',
  borderRadius: '10px',
  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
  backgroundColor: 'white'
};

const avatarStyle = {
  margin: '10px',
  backgroundColor: '#ff758c',
};

const formStyle = {
  width: '100%',
  marginTop: '20px',
};

const submitButtonStyle = {
  margin: '24px 0 16px',
  background: 'linear-gradient(to right,rgb(71, 71, 176),rgb(71, 71, 176))',
  borderRadius: '20px',
  height: '48px'
};

export default function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await login(formData);
      localStorage.setItem('token', response.access);
      navigate('/dashboard');
    } catch (err) {
      setError('Invalid username or password');
    }
  };

  return (
    <Box sx={containerStyle}>
      <CssBaseline />
      <Paper elevation={10} sx={paperStyle}>
        <Avatar sx={avatarStyle}>
          <LockOutlinedIcon />
        </Avatar>
        
        <Typography component="h1" variant="h5" sx={{ fontWeight: 'bold' }}>
          SIGN IN
        </Typography>
        
        <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
          Already members
        </Typography>
        
        {error && (
          <Typography color="error" sx={{ mt: 1 }}>
            {error}
          </Typography>
        )}
        
        <Box component="form" onSubmit={handleSubmit} sx={formStyle}>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Username"
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            sx={{ 
              '& .MuiOutlinedInput-root': {
                borderRadius: '20px',
              }
            }}
          />
          
          <TextField
            margin="normal"
            required
            fullWidth
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            sx={{ 
              '& .MuiOutlinedInput-root': {
                borderRadius: '20px',
              }
            }}
          />
          
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={submitButtonStyle}
          >
            SIGN IN
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}