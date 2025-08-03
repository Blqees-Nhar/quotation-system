import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/admin/Dashboard';
import Quotations from './pages/admin/Quotations';
import ProfilePage from './pages/admin/ProfilePage';
import ProfileForm from './pages/admin/ProfileForm';
import Login from './pages/auth/Login';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/login" element={<Login />} />

        {/* جميع صفحات لوحة التحكم ضمن Layout */}
        <Route element={<PrivateRoute><Layout /></PrivateRoute>}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/quotations" element={<Quotations />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/create" element={<ProfileForm />} />
         <Route path="/profile/edit" element={<ProfileForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
