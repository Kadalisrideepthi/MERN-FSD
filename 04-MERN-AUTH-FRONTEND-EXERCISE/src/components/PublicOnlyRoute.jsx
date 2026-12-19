import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../context/AuthContext';

function PublicOnlyRoute() {
  const { status } = useAuth();

  if (status === 'loading') return <p>Loading...</p>;

  if (status === 'authenticated') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export default PublicOnlyRoute;