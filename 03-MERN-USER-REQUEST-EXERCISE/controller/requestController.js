const {
    createRequest,
    getMyRequests,
    getAllRequests,
    getRequestById,
    updateRequest
} = require("../service/requestServices");

const create = async (req, res, next) => {
    try {
        const request = await createRequest({
            ...req.body,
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

const getMine = async (req, res, next) => {
    try {
        const requests = await getMyRequests(req.user._id);
        res.status(200).json({ requests });
    } catch (error) {
        next(error);
    }
};

const getAll = async (req, res, next) => {
    try {
        const requests = await getAllRequests();
        res.status(200).json({ requests });
    } catch (error) {
        next(error);
    }
};

const getOne = async (req, res, next) => {
    try {
        const request = await getRequestById(req.params.id);

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        const ownerId = request.user._id.toString();

        if (
            req.user.role !== "ADMIN" &&
            ownerId !== req.user._id.toString()
        ) {
            return res.status(403).json({ message: "Access denied" });
        }

        res.status(200).json({ request });
    } catch (error) {
        next(error);
    }
};

const update = async (req, res, next) => {
    try {
        const request = await getRequestById(req.params.id);

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        if (request.user._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Access denied" });
        }

        if (request.status !== "PENDING") {
            return res.status(400).json({
                message: "Only pending requests can be updated"
            });
        }

        const allowedFields = ["loanType", "amount", "tenureMonths", "purpose"];
        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        const updated = await updateRequest(req.params.id, updates);

        res.status(200).json({
            message: "Request updated successfully",
            request: updated
        });
    } catch (error) {
        next(error);
    }
};

const cancel = async (req, res, next) => {
    try {
        const request = await getRequestById(req.params.id);

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        if (request.user._id.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Access denied" });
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

const updateStatus = async (req, res, next) => {
    try {
        const request = await getRequestById(req.params.id);

        if (!request) {
            return res.status(404).json({ message: "Request not found" });
        }

        if (request.status !== "PENDING") {
            return res.status(400).json({
                message: "Only pending requests can be reviewed"
            });
        }

        const { status, remarks } = req.body;

        if (!["APPROVED", "REJECTED"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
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