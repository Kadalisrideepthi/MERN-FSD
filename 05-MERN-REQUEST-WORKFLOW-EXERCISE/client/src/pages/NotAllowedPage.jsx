import { Link } from "react-router";

const NotAllowedPage = () => {
    return (
        <div className="page-container">
            <h1>Access Denied</h1>
            <p>You do not have permission to access this page.</p>
            <Link to="/dashboard">Go to Dashboard</Link>
        </div>
    );
};

export default NotAllowedPage;