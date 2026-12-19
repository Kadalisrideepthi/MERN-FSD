const StatusBadge = ({ status }) => {
    const colors = {
        DRAFT: "#64748b",
        PENDING: "#d97706",
        APPROVED: "#16a34a",
        REJECTED: "#dc2626",
        CANCELLED: "#6b7280"
    };

    return (
        <span
            style={{
                backgroundColor: colors[status] || "#64748b",
                color: "white",
                padding: "5px 12px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: "bold"
            }}
        >
            {status}
        </span>
    );
};

export default StatusBadge;