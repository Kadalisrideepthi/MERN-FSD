const Message = ({ type = "info", children }) => {
    const colors = {
        success: "#16a34a",
        error: "#dc2626",
        info: "#2563eb"
    };

    return (
        <p
            style={{
                color: colors[type] || colors.info,
                padding: "10px",
                borderRadius: "6px",
                backgroundColor: "#f1f5f9"
            }}
        >
            {children}
        </p>
    );
};

export default Message;