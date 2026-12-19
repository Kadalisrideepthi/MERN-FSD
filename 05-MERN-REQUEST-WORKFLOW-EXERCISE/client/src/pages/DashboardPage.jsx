import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import Message from "../components/Message";

const DashboardPage = () => {
    const { user, logout, loadUser } = useAuth();
    const navigate = useNavigate();

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleReload = async () => {
        setLoading(true);
        setMessage("");

        try {
            await loadUser();
            setMessage("Profile reloaded successfully");
        } catch {
            setMessage("Unable to reload profile");
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await logout();
        navigate("/login");
    };

    return (
        <div className="page-container">
            <h1>{user?.role === "ADMIN" ? "Admin Dashboard" : "User Dashboard"}</h1>

            <h2>Welcome, {user?.name}</h2>

            <div className="profile-card">
                <p><strong>Name:</strong> {user?.name}</p>
                <p><strong>Email:</strong> {user?.email}</p>
                <p><strong>Age:</strong> {user?.age}</p>
                <p><strong>Role:</strong> {user?.role}</p>
            </div>

            {message && <Message type="info">{message}</Message>}

            <button onClick={() => navigate("/requests")}>
                View Requests
            </button>

            <button onClick={handleReload} disabled={loading}>
                {loading ? "Reloading..." : "Reload Profile"}
            </button>

            <button onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
};

export default DashboardPage;