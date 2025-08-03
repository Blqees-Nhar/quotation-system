import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { 
  Box, 
  Typography, 
  TextField, 
  Button, 
  Avatar,
  InputAdornment,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton
} from '@mui/material';
import { 
  Business, 
  Description, 
  Phone, 
  Email, 
  Save, 
  ArrowBack,
  Palette,
  Public,
  Home
} from '@mui/icons-material';
import { saveCompanyProfile, getCompanyProfile } from '../../api/company';
import { useSnackbar } from 'notistack';

const INDUSTRY_OPTIONS = [
  'Information Technology',
  'Finance',
  'Manufacturing',
  'Retail',
  'Other'
];

const ProfileForm = () => {
  const { mode } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    commercial_id: '',
    tax_id: '',
    phone: '',
    email: '',
    industry: 'Other',
    primary_color: '#4a148c',
    secondary_color: '#ff6f00',
    address: '',
    website: '',
    logo: null
  });
  const [logoPreview, setLogoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  useEffect(() => {
    if (mode === 'edit') {
      const fetchData = async () => {
        try {
          const response = await getCompanyProfile();
          setFormData({
            ...response.data,
            logo: null
          });
          if (response.data.logo_url) {
            setLogoPreview(response.data.logo_url);
          }
        } catch (error) {
          enqueueSnackbar('Failed to load profile', { variant: 'error' });
          navigate('/profile');
        }
      };
      fetchData();
    }
  }, [mode, navigate, enqueueSnackbar]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ ...prev, logo: file }));
      setLogoPreview(URL.createObjectURL(file));
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  
  try {
    const formPayload = new FormData();
    // أضف كل الحقول يدويًا لتجنب المشاكل:
    formPayload.append('name', formData.name);
    formPayload.append('email', formData.email);
    formPayload.append('phone', formData.phone);
    // ... أضف بقية الحقول بنفس الطريقة
    
    if (formData.logo) {
      formPayload.append('logo', formData.logo); // تأكد من أن الملف مرفق
    }

    // أضف headers إذا لزم الأمر:
    const config = {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem('token')}`, // إذا كان مطلوبًا
      },
    };

    const response = await axios.post(
      '/api/company/profile', 
      formPayload, 
      config
    );
    console.log("Success:", response.data);
    enqueueSnackbar("تم الحفظ بنجاح!", { variant: 'success' });
  } catch (error) {
    console.error("Error details:", error.response?.data); // <-- سجل الخطأ بالتفصيل
    enqueueSnackbar(error.response?.data?.message || "فشل الحفظ", { variant: 'error' });
  } finally {
    setLoading(false);
  }
};

  return (
    <Box sx={{ p: 3, maxWidth: 800, mx: 'auto' }}>
      <Box display="flex" alignItems="center" mb={3}>
        <IconButton onClick={() => navigate('/profile')} sx={{ mr: 2 }}>
          <ArrowBack />
        </IconButton>
        <Typography variant="h4">
          {mode === 'edit' ? 'Edit' : 'Create'} Company Profile
        </Typography>
      </Box>

      <form onSubmit={handleSubmit}>
        {/* Logo Upload */}
        <Box display="flex" alignItems="center" mb={3}>
          <input
            accept="image/*"
            style={{ display: 'none' }}
            id="logo-upload"
            type="file"
            onChange={handleLogoChange}
          />
          <label htmlFor="logo-upload">
            <IconButton component="span">
              <Avatar 
                src={logoPreview} 
                sx={{ width: 100, height: 100 }}
              >
                {!logoPreview && <Business fontSize="large" />}
              </Avatar>
            </IconButton>
          </label>
          <Typography variant="body1" sx={{ ml: 2 }}>
            {logoPreview ? 'Change Logo' : 'Upload Logo'}
          </Typography>
        </Box>

        {/* Basic Information */}
        <Typography variant="h6" gutterBottom>
          Basic Information
        </Typography>
        <Box mb={3}>
          <TextField
            fullWidth
            label="Company Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Business />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            fullWidth
            label="Commercial ID"
            name="commercial_id"
            value={formData.commercial_id}
            onChange={handleChange}
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Description />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            fullWidth
            label="Tax ID"
            name="tax_id"
            value={formData.tax_id}
            onChange={handleChange}
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Description />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Contact Information */}
        <Typography variant="h6" gutterBottom>
          Contact Information
        </Typography>
        <Box mb={3}>
          <TextField
            fullWidth
            label="Phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Phone />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email />
                </InputAdornment>
              ),
            }}
          />
          <TextField
            fullWidth
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            margin="normal"
            multiline
            rows={3}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Home />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {/* Additional Information */}
        <Typography variant="h6" gutterBottom>
          Additional Information
        </Typography>
        <Box mb={3}>
          <FormControl fullWidth margin="normal">
            <InputLabel>Industry</InputLabel>
            <Select
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              label="Industry"
            >
              {INDUSTRY_OPTIONS.map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Website"
            name="website"
            value={formData.website}
            onChange={handleChange}
            margin="normal"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Public />
                </InputAdornment>
              ),
            }}
          />
          <Box display="flex" gap={2} mt={2}>
            <Box flex={1}>
              <TextField
                fullWidth
                label="Primary Color"
                name="primary_color"
                type="color"
                value={formData.primary_color}
                onChange={handleChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Palette />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
            <Box flex={1}>
              <TextField
                fullWidth
                label="Secondary Color"
                name="secondary_color"
                type="color"
                value={formData.secondary_color}
                onChange={handleChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Palette />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          </Box>
        </Box>
        
        <Box mt={4} display="flex" justifyContent="flex-end" gap={2}>
          <Button
            variant="outlined"
            onClick={() => navigate('/profile')}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            startIcon={loading ? <CircularProgress size={24} /> : <Save />}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Save'}
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default ProfileForm;