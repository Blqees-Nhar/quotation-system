import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { verifyToken } from '../api/auth';

export default function PrivateRoute({ children }) {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    useEffect(() => {
        const checkAuth = async () => {
            if (!token || !(await verifyToken(token))) {
                navigate('/auth/login');
            }
        };
        checkAuth();
    }, [navigate, token]);

    return children;
}