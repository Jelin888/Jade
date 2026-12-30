import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/common/Loader';

/**
 * Guards routes that require authentication.
 * Redirects to /auth/login if the user is not logged in.
 */
const ProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <Loader fullScreen />;
  if (!user) return <Navigate to="/auth/login" replace />;

  return <Outlet />;
};

export default ProtectedRoute;
