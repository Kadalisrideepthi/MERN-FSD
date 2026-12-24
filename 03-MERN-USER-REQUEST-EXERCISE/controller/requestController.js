
const {
    createRequest,
    getMyRequests,
    getAllRequests,
    getRequestById,
    updateRequest
} = require("../service/requestServices");

// Create request
const create = async (req, res, next) => {
    try {
        const {
            loanType,
            amount,
            tenureMonths,
            purpose
        } = req.body || {};

        const request = await createRequest({
            loanType,
            amount,
            tenureMonths,
            purpose,
            user: req.user._id
        });

        res.status(201).json({
            message: "Request created successfully",
            request
        });
    } catch (error) {
        next(error);
    }
};

// Get logged-in user's requests
const getMine = async (req, res, next) => {
    try {
        const requests = await getMyRequests(req.user._id);
        res.status(200).json({ requests });
    } catch (error) {
        next(error);
    }
};

// Get all requests (Admin)
const getAll = async (req, res, next) => {
    try {
        const requests = await getAllRequests();
        res.status(200).json({ requests });
    } catch (error) {
        next(error);
    }
};

// Get request by ID
const getOne = async (req, res, next) => {
    try {
        const request = await getRequestById(req.params.id);

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        const ownerId = request.user._id
            ? request.user._id.toString()
            : request.user.toString();

        if (
            req.user.role !== "ADMIN" &&
            ownerId !== req.user._id.toString()
        ) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        res.status(200).json({ request });
    } catch (error) {
        next(error);
    }
};

// Update request
const update = async (req, res, next) => {
    try {
        const request = await getRequestById(req.params.id);

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        const ownerId = request.user._id
            ? request.user._id.toString()
            : request.user.toString();

        if (ownerId !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        if (request.status !== "PENDING") {
            return res.status(400).json({
                message: "Only pending requests can be updated"
            });
        }

        const body = req.body || {};
        const allowedFields = [
            "loanType",
            "amount",
            "tenureMonths",
            "purpose"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (body[field] !== undefined) {
                updates[field] = body[field];
            }
        });

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "No valid fields to update"
            });
        }

        const updated = await updateRequest(
            req.params.id,
            updates
        );

        res.status(200).json({
            message: "Request updated successfully",
            request: updated
        });
    } catch (error) {
        next(error);
    }
};

// Cancel request
const cancel = async (req, res, next) => {
    try {
        const request = await getRequestById(req.params.id);

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        const ownerId = request.user._id
            ? request.user._id.toString()
            : request.user.toString();

        if (ownerId !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        if (request.status !== "PENDING") {
            return res.status(400).json({
                message: "Only pending requests can be cancelled"
            });
        }

        const updated = await updateRequest(req.params.id, {
            status: "CANCELLED"
        });

        res.status(200).json({
            message: "Request cancelled successfully",
            request: updated
        });
    } catch (error) {
        next(error);
    }
};

// Approve or reject request (Admin)
const updateStatus = async (req, res, next) => {
    try {
        const request = await getRequestById(req.params.id);

        if (!request) {
            return res.status(404).json({
                message: "Request not found"
            });
        }

        if (request.status !== "PENDING") {
            return res.status(400).json({
                message: "Only pending requests can be reviewed"
            });
        }

        const { status, remarks } = req.body || {};

        if (!["APPROVED", "REJECTED"].includes(status)) {
            return res.status(400).json({
                message: "Invalid status"
            });
        }

        if (status === "REJECTED" && !remarks?.trim()) {
            return res.status(400).json({
                message: "Remarks are required for rejection"
            });
        }

        const updated = await updateRequest(req.params.id, {
            status,
            remarks: remarks || "",
            reviewedBy: req.user._id,
            reviewedAt: new Date()
        });

        res.status(200).json({
            message: `Request ${status.toLowerCase()} successfully`,
            request: updated
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    create,
    getMine,
    getAll,
    getOne,
    update,
    cancel,
    updateStatus
};
