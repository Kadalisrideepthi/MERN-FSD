import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import {
    getRequestById,
    updateRequest,
    submitRequest,
    discardRequest,
    cancelRequest,
    decideRequest
} from "../api/requestApi";
import { useAuth } from "../context/AuthContext";
import StatusBadge from "../components/StatusBadge";
import Message from "../components/Message";
import Loading from "../components/Loading";
import ConfirmInline from "../components/ConfirmInline";

const RequestDetailPage = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [request, setRequest] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState(location.state?.message || "");
    const [remarks, setRemarks] = useState("");
    const [editing, setEditing] = useState(false);
    const [confirmAction, setConfirmAction] = useState("");
    const [saving, setSaving] = useState(false);

    const isAdmin = user?.role === "ADMIN";
    const isOwner = request?.user?._id === user?.id ||
        request?.user?._id === user?._id ||
        request?.user === user?.id;

    const [form, setForm] = useState({
        loanType: "",
        amount: "",
        tenureMonths: "",
        purpose: ""
    });

    const fetchRequest = async () => {
        setLoading(true);
        setError("");

        try {
            const response = await getRequestById(id);
            setRequest(response.data);

            setForm({
                loanType: response.data.loanType,
                amount: response.data.amount,
                tenureMonths: response.data.tenureMonths,
                purpose: response.data.purpose
            });
        } catch (err) {
            setError(err.response?.data?.message || "Unable to fetch request");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequest();
    }, [id]);

    const runAction = async (action) => {
        setSaving(true);
        setError("");
        setMessage("");

        try {
            if (action === "submit") {
                await submitRequest(id);
                setMessage("Request submitted successfully");
            } else if (action === "discard") {
                await discardRequest(id);
                navigate("/requests", {
                    state: { message: "Draft discarded." }
                });
                return;
            } else if (action === "cancel") {
                await cancelRequest(id);
                setMessage("Request cancelled successfully");
            } else if (action === "approve" || action === "reject") {
                await decideRequest(id, {
                    status: action === "approve" ? "APPROVED" : "REJECTED",
                    remarks
                });
                setMessage(`Request ${action}d successfully`);
            }

            setConfirmAction("");
            await fetchRequest();
        } catch (err) {
            setError(err.response?.data?.message || "Action failed");

            if (err.response?.status === 409) {
                await fetchRequest();
            }
        } finally {
            setSaving(false);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError("");

        try {
            await updateRequest(id, {
                ...form,
                amount: Number(form.amount),
                tenureMonths: Number(form.tenureMonths)
            });

            setEditing(false);
            setMessage("Draft updated successfully");
            await fetchRequest();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to update draft");

            if (err.response?.status === 409) {
                await fetchRequest();
            }
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <Loading />;

    if (error && !request) {
        return (
            <div className="page-container">
                <Message type="error">{error}</Message>
                <button onClick={() => navigate("/requests")}>
                    Back to Requests
                </button>
            </div>
        );
    }

    if (!request) return null;

    const isDraft = request.status === "DRAFT";
    const isPending = request.status === "PENDING";

    return (
        <div className="page-container">
            <h1>Loan Request Details</h1>

            {message && <Message type="success">{message}</Message>}
            {error && <Message type="error">{error}</Message>}

            <div className="profile-card">
                <p><strong>Loan Type:</strong> {request.loanType}</p>
                <p><strong>Amount:</strong> ₹{request.amount}</p>
                <p><strong>Tenure:</strong> {request.tenureMonths} months</p>
                <p><strong>Purpose:</strong> {request.purpose}</p>
                <p><strong>Status:</strong> <StatusBadge status={request.status} /></p>
                <p><strong>Created:</strong> {new Date(request.createdAt).toLocaleString()}</p>
                <p><strong>Submitted:</strong> {request.submittedAt ? new Date(request.submittedAt).toLocaleString() : "Not submitted"}</p>
                <p><strong>Requester:</strong> {request.user?.name}</p>
                <p><strong>Reviewed By:</strong> {request.reviewedBy?.name || "Not reviewed"}</p>
                <p><strong>Reviewed At:</strong> {request.reviewedAt ? new Date(request.reviewedAt).toLocaleString() : "Not reviewed"}</p>
                <p><strong>Remarks:</strong> {request.remarks || "No remarks"}</p>
            </div>

            {!isAdmin && isOwner && isDraft && !editing && (
                <>
                    <button onClick={() => setEditing(true)}>Edit Draft</button>
                    <button onClick={() => setConfirmAction("submit")}>Submit Request</button>
                    <button onClick={() => setConfirmAction("discard")}>Discard Draft</button>
                </>
            )}

            {editing && (
                <form onSubmit={handleUpdate}>
                    <h2>Edit Draft</h2>

                    <select
                        value={form.loanType}
                        onChange={(e) => setForm({ ...form, loanType: e.target.value })}
                    >
                        <option value="HOME">Home Loan</option>
                        <option value="PERSONAL">Personal Loan</option>
                        <option value="EDUCATION">Education Loan</option>
                        <option value="VEHICLE">Vehicle Loan</option>
                    </select>

                    <input
                        type="number"
                        value={form.amount}
                        onChange={(e) => setForm({ ...form, amount: e.target.value })}
                        min="10000"
                        max="10000000"
                        required
                    />

                    <input
                        type="number"
                        value={form.tenureMonths}
                        onChange={(e) => setForm({ ...form, tenureMonths: e.target.value })}
                        min="6"
                        max="360"
                        step="1"
                        required
                    />

                    <textarea
                        value={form.purpose}
                        onChange={(e) => setForm({ ...form, purpose: e.target.value })}
                        minLength="10"
                        maxLength="200"
                        required
                    />

                    <button type="submit" disabled={saving}>
                        {saving ? "Saving..." : "Save Changes"}
                    </button>

                    <button type="button" onClick={() => setEditing(false)}>
                        Stop Editing
                    </button>
                </form>
            )}

            {!isAdmin && isOwner && isPending && (
                <button onClick={() => setConfirmAction("cancel")}>
                    Cancel Request
                </button>
            )}

            {isAdmin && isPending && (
                <div>
                    <h2>Review Request</h2>

                    <textarea
                        placeholder="Remarks (required for rejection)"
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        maxLength="300"
                    />

                    <button onClick={() => setConfirmAction("approve")}>
                        Approve
                    </button>

                    <button onClick={() => setConfirmAction("reject")}>
                        Reject
                    </button>
                </div>
            )}

            {confirmAction && (
                <ConfirmInline
                    message={`Are you sure you want to ${confirmAction} this request?`}
                    onConfirm={() => runAction(confirmAction)}
                    onCancel={() => setConfirmAction("")}
                />
            )}

            <button onClick={() => navigate("/requests")}>
                Back to Requests
            </button>
        </div>
    );
};

export default RequestDetailPage;