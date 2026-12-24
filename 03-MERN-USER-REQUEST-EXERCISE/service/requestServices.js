
const Request = require("../model/requestSchema");

// Create request
const createRequest = async (data) => {
    return await Request.create(data);
};

// Get logged-in user's requests
const getMyRequests = async (userId) => {
    return await Request.find({ user: userId })
        .sort({ createdAt: -1 });
};

// Get all requests
const getAllRequests = async () => {
    return await Request.find()
        .populate("user", "name email")
        .populate("reviewedBy", "name email")
        .sort({ createdAt: -1 });
};

// Get request by ID
const getRequestById = async (id) => {
    return await Request.findById(id)
        .populate("user", "name email")
        .populate("reviewedBy", "name email");
};

// Update request
const updateRequest = async (id, data) => {
    return await Request.findByIdAndUpdate(
        id,
        { $set: data },
        {
            new: true,
            runValidators: true
        }
    )
    .populate("user", "name email")
    .populate("reviewedBy", "name email");
};

// Delete user's requests
const deleteUserRequests = async (userId) => {
    return await Request.deleteMany({ user: userId });
};

module.exports = {
    createRequest,
    getMyRequests,
    getAllRequests,
    getRequestById,
    updateRequest,
    deleteUserRequests
};
