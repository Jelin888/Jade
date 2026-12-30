import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/common/Loader';

/**
 * Guards routes that require admin role.
 * Redirects to home if the user is not an admin.
 */
const AdminRoute = () => {
  const { user, loading, isAdmin } = useAuth();

  if (loading) return <Loader fullScreen />;
  if (!user) return <Navigate to="/auth/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default AdminRoute;
