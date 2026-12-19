
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute() {
  const { status } = useAuth();

  if (status === 'loading') {
    return <p>Loading...</p>;
  }

  if (status === 'guest') {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
