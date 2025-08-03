import axios from 'axios';

const API_URL = 'http://localhost:8000/api/company';

export const getCompanyProfile = async () => {
  try {
    const response = await axios.get(`${API_URL}/profile/`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching profile:', error);
    throw error;
  }
};

export const saveCompanyProfile = async (formData, isEdit = false) => {
  try {
    const method = isEdit ? 'put' : 'post';
    const response = await axios[method](`${API_URL}/profile/`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error saving profile:', error);
    throw error;
  }
};