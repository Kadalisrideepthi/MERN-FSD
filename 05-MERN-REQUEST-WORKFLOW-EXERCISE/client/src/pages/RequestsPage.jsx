import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getMyRequests, getAllRequests } from "../api/requestApi";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import Message from "../components/Message";
import Loading from "../components/Loading";

const RequestsPage = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [requests, setRequests] = useState([]);
    const [status, setStatus] = useState("ALL");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const isAdmin = user?.role === "ADMIN";

    const fetchRequests = async () => {
        setLoading(true);
        setError("");

        try {
            const response = isAdmin
                ? await getAllRequests()
                : await getMyRequests();

            setRequests(response.data || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to fetch requests"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, [isAdmin]);

    const filteredRequests = status === "ALL"
        ? requests
        : requests.filter((request) => request.status === status);

    if (loading) return <Loading />;

    return (
        <div className="page-container">
            <h1>{isAdmin ? "All Loan Requests" : "My Loan Requests"}</h1>

            {error && <Message type="error">{error}</Message>}

            {!isAdmin && (
                <button onClick={() => navigate("/requests/new")}>
                    New Request
                </button>
            )}

            <button onClick={fetchRequests}>Refresh</button>

            <div>
                <label>Filter by status: </label>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="ALL">All</option>
                    <option value="DRAFT">Draft</option>
                    <option value="PENDING">Pending</option>
                    <option value="APPROVED">Approved</option>
                    <option value="REJECTED">Rejected</option>
                    <option value="CANCELLED">Cancelled</option>
                </select>
            </div>

            {filteredRequests.length === 0 ? (
                <p>No requests yet.</p>
            ) : (
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Loan Type</th>
                                <th>Amount</th>
                                <th>Tenure</th>
                                <th>Status</th>
                                <th>Created Date</th>
                                {isAdmin && <th>Requester</th>}
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredRequests.map((request) => (
                                <tr key={request._id}>
                                    <td>{request.loanType}</td>
                                    <td>₹{request.amount}</td>
                                    <td>{request.tenureMonths} months</td>
                                    <td>
                                        <StatusBadge status={request.status} />
                                    </td>
                                    <td>
                                        {new Date(request.createdAt).toLocaleDateString()}
                                    </td>

                                    {isAdmin && (
                                        <td>
                                            {request.user?.name}
                                            <br />
                                            {request.user?.email}
                                        </td>
                                    )}

                                    <td>
                                        <button
                                            onClick={() =>
                                                navigate(`/requests/${request._id}`)
                                            }
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default RequestsPage;