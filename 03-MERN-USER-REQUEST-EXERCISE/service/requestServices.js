
const Request = require("../model/requestSchema");

const createRequest = async (data) => {
    return await Request.create(data);
};

const getMyRequests = async (userId) => {
    return await Request.find({ user: userId }).sort({ createdAt: -1 });
};

const getAllRequests = async () => {
    return await Request.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 });
};

const getRequestById = async (id) => {
    return await Request.findById(id).populate("user", "name email");
};

const updateRequest = async (id, data) => {
    return await Request.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    });
};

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
