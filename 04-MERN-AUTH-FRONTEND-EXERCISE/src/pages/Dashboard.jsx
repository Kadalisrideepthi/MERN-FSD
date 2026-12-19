import { useAuth } from '../context/AuthContext';

function Dashboard() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  const handleReload = () => {
    window.location.reload();
  };

  const isAdmin = user?.role?.toUpperCase() === 'ADMIN';

  return (
    <div className="dashboard-container">
      <h1>{isAdmin ? 'Admin Dashboard' : 'Customer Dashboard'}</h1>

      <h2>Welcome, {user?.name}</h2>

      <div className="profile">
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Age:</strong> {user?.age}</p>
        <p><strong>Role:</strong> {user?.role}</p>
      </div>

      <button onClick={handleReload}>Reload Profile</button>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;