import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

const RoleRoute = ({ allowedRoles }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return <p>Loading...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return allowedRoles.includes(user.role)
        ? <Outlet />
        : <Navigate to="/not-allowed" replace />;
};

export default RoleRoute;