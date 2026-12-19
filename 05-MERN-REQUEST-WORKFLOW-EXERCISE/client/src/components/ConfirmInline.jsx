const ConfirmInline = ({ message, onConfirm, onCancel }) => {
    return (
        <div style={{ marginTop: "12px" }}>
            <p>{message}</p>

            <button onClick={onConfirm}>
                Yes, confirm
            </button>

            <button onClick={onCancel} style={{ marginLeft: "10px" }}>
                No, go back
            </button>
        </div>
    );
};

export default ConfirmInline;