import axios from 'axios';

const API_URL = 'http://localhost:8000/api/auth/';

export const login = async (credentials) => {
    const response = await axios.post(`${API_URL}login/`, credentials);
    return response.data;
};

export const verifyToken = async (token) => {
    try {
        const response = await axios.get(`${API_URL}verify/`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data.status === 'valid';
    } catch (error) {
        return false;
    }
};

export const getProfile = async () => {
    const token = localStorage.getItem('token');
    return axios.get(`${API_URL}profile/`, {
        headers: { Authorization: `Bearer ${token}` }
    });
};