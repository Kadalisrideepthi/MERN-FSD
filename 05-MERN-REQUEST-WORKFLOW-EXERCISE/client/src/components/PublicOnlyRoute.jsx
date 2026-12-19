import { Navigate, Outlet } from "react-router";
import { useAuth } from "../context/AuthContext";

const PublicOnlyRoute = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <p>Loading...</p>;
    }

    return user ? <Navigate to="/dashboard" replace /> : <Outlet />;
};

export default PublicOnlyRoute;