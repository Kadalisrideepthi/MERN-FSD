import { useState } from "react";
import { useNavigate } from "react-router";
import { createRequest } from "../api/requestApi";
import Message from "../components/Message";

const RequestNewPage = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        loanType: "PERSONAL",
        amount: "",
        tenureMonths: "",
        purpose: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await createRequest({
                ...form,
                amount: Number(form.amount),
                tenureMonths: Number(form.tenureMonths)
            });

            navigate(`/requests/${response.data._id}`, {
                state: { message: "Draft created successfully" }
            });
        } catch (err) {
            setError(err.response?.data?.message || "Unable to create draft");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-container">
            <h1>New Loan Request</h1>

            {error && <Message type="error">{error}</Message>}

            <form onSubmit={handleSubmit}>
                <label>Loan Type</label>
                <select
                    name="loanType"
                    value={form.loanType}
                    onChange={handleChange}
                >
                    <option value="HOME">Home Loan</option>
                    <option value="PERSONAL">Personal Loan</option>
                    <option value="EDUCATION">Education Loan</option>
                    <option value="VEHICLE">Vehicle Loan</option>
                </select>

                <label>Amount (₹)</label>
                <input
                    type="number"
                    name="amount"
                    value={form.amount}
                    onChange={handleChange}
                    min="10000"
                    max="10000000"
                    required
                />

                <label>Tenure (Months)</label>
                <input
                    type="number"
                    name="tenureMonths"
                    value={form.tenureMonths}
                    onChange={handleChange}
                    min="6"
                    max="360"
                    step="1"
                    required
                />

                <label>Purpose</label>
                <textarea
                    name="purpose"
                    value={form.purpose}
                    onChange={handleChange}
                    minLength="10"
                    maxLength="200"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Save as Draft"}
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/requests")}
                >
                    Cancel
                </button>
            </form>
        </div>
    );
};

export default RequestNewPage;