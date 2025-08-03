import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Box, 
  Typography, 
  Button, 
  Avatar,
  Card,
  CardContent,
  Stack,
  Divider,
  CircularProgress,
  IconButton
} from '@mui/material';
import { Edit, Add, Business, Refresh } from '@mui/icons-material';
import { getCompanyProfile } from '../../api/company';
import { useSnackbar } from 'notistack';

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await getCompanyProfile();
      setProfile(response.data);
    } catch (error) {
      enqueueSnackbar('Failed to load profile', { variant: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );
  }

  if (!profile) {
    return (
      <Box textAlign="center" mt={10}>
        <Business sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h5" gutterBottom>
          No Company Profile Found
        </Typography>
        <Button
          variant="contained"
          size="large"
          startIcon={<Add />}
          onClick={() => navigate('/profile/create')}
          sx={{ mt: 2 }}
        >
          Create Profile
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography variant="h4">Company Profile</Typography>
            <Box>
              <IconButton onClick={fetchProfile} sx={{ mr: 1 }}>
                <Refresh />
              </IconButton>
              <Button 
                variant="contained" 
                startIcon={<Edit />}
                onClick={() => navigate('/profile/edit')}
              >
                Edit
              </Button>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          <Stack spacing={3}>
            <Box display="flex" alignItems="center">
              <Avatar 
                src={profile.logo_url} 
                sx={{ 
                  width: 80, 
                  height: 80, 
                  mr: 3,
                  bgcolor: profile.primary_color 
                }}
              />
              <Box>
                <Typography variant="h5">{profile.name}</Typography>
                <Typography color="text.secondary">{profile.industry}</Typography>
              </Box>
            </Box>

            <Box>
              <Typography variant="subtitle1" color="text.secondary">Commercial ID</Typography>
              <Typography>{profile.commercial_id}</Typography>
            </Box>

            <Box>
              <Typography variant="subtitle1" color="text.secondary">Tax ID</Typography>
              <Typography>{profile.tax_id}</Typography>
            </Box>

            <Box>
              <Typography variant="subtitle1" color="text.secondary">Contact</Typography>
              <Typography>{profile.phone}</Typography>
              {profile.email && <Typography>{profile.email}</Typography>}
              {profile.address && <Typography sx={{ mt: 1 }}>{profile.address}</Typography>}
            </Box>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
};

export default ProfilePage;