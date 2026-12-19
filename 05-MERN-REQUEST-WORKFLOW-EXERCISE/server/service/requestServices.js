
const mongoose = require("mongoose");
const Request = require("../model/requestSchema");

const createError = (message, statusCode) => {
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
};

const validateId = (id) => {
    if (!mongoose.isValidObjectId(id)) {
        throw createError("Invalid request id", 400);
    }
};

const findRequest = async (id) => {
    validateId(id);

    const request = await Request.findOne({
        _id: id,
        isDeleted: false
    });

    if (!request) {
        throw createError("Request not found", 404);
    }

    return request;
};

const checkOwner = (request, userId) => {
    if (request.user.toString() !== userId.toString()) {
        throw createError(
            "Access denied: only the owner can edit, submit, cancel or discard this request",
            403
        );
    }
};

const createRequest = async (userId, data) => {
    const { loanType, amount, tenureMonths, purpose } = data || {};

    return await Request.create({
        user: userId,
        loanType,
        amount,
        tenureMonths,
        purpose,
        status: "DRAFT"
    });
};

const getMyRequests = async (userId) => {
    return await Request.find({
        user: userId,
        isDeleted: false
    }).sort({ createdAt: -1 });
};

const getAllRequests = async () => {
    return await Request.find({
        isDeleted: false,
        status: { $ne: "DRAFT" }
    })
        .populate("user", "name email role")
        .populate("reviewedBy", "name email")
        .sort({ createdAt: -1 });
};

const getOneRequest = async (id, user) => {
    const request = await findRequest(id);

    if (request.status === "DRAFT" && user.role === "ADMIN") {
        throw createError("Request not found", 404);
    }

    if (user.role === "USER") {
        if (request.user.toString() !== user._id.toString()) {
            throw createError(
                "Access denied: you can only access your own requests",
                403
            );
        }
    }

    await request.populate("user", "name email role");
    await request.populate("reviewedBy", "name email");

    return request;
};

const updateRequest = async (id, userId, data) => {
    const request = await findRequest(id);

    checkOwner(request, userId);

    if (request.status !== "DRAFT") {
        throw createError("Only DRAFT requests can be edited", 409);
    }

    const allowed = [
        "loanType",
        "amount",
        "tenureMonths",
        "purpose"
    ];

    const keys = Object.keys(data || {});

    if (!keys.length) {
        throw createError("No fields provided to update", 400);
    }

    if (keys.some(key => !allowed.includes(key))) {
        throw createError(
            "Only loanType, amount, tenureMonths and purpose can be edited",
            400
        );
    }

    keys.forEach(key => {
        request[key] = data[key];
    });

    await request.save();
    return request;
};

const submitRequest = async (id, userId) => {
    const request = await findRequest(id);

    checkOwner(request, userId);

    if (request.status !== "DRAFT") {
        throw createError("Only DRAFT requests can be submitted", 409);
    }

    request.status = "PENDING";
    request.submittedAt = new Date();

    await request.save();
    return request;
};

const discardRequest = async (id, userId) => {
    const request = await findRequest(id);

    checkOwner(request, userId);

    if (request.status !== "DRAFT") {
        throw createError("Only DRAFT requests can be discarded", 409);
    }

    request.isDeleted = true;
    request.deletedAt = new Date();

    await request.save();
    return request;
};

const cancelRequest = async (id, userId) => {
    const request = await findRequest(id);

    checkOwner(request, userId);

    if (request.status !== "PENDING") {
        throw createError("Only PENDING requests can be cancelled", 409);
    }

    request.status = "CANCELLED";

    await request.save();
    return request;
};

const decideRequest = async (id, adminId, status, remarks) => {
    const request = await findRequest(id);

    if (request.status === "DRAFT") {
        throw createError("Request not found", 404);
    }

    if (request.status !== "PENDING") {
        throw createError(
            "Only PENDING requests can be approved or rejected",
            409
        );
    }

    if (!["APPROVED", "REJECTED"].includes(status)) {
        throw createError(
            "Status must be APPROVED or REJECTED",
            400
        );
    }

    if (status === "REJECTED" && !remarks?.trim()) {
        throw createError(
            "Remarks are required when rejecting a request",
            400
        );
    }

    request.status = status;
    request.reviewedBy = adminId;
    request.reviewedAt = new Date();
    request.remarks = remarks?.trim() || "";

    await request.save();
    return request;
};

module.exports = {
    createRequest,
    getMyRequests,
    getAllRequests,
    getOneRequest,
    updateRequest,
    submitRequest,
    discardRequest,
    cancelRequest,
    decideRequest
};
