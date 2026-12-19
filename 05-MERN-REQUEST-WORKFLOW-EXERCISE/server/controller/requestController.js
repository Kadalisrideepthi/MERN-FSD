const requestService = require("../service/requestServices");

const asyncHandler = (fn) => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

const create = asyncHandler(async (req, res) => {
    const request = await requestService.createRequest(
        req.user._id,
        req.body
    );

    res.status(201).json({
        success: true,
        message: "Draft created successfully",
        data: request
    });
});

const getMine = asyncHandler(async (req, res) => {
    const requests = await requestService.getMyRequests(req.user._id);

    res.status(200).json({
        success: true,
        message: "Requests fetched successfully",
        count: requests.length,
        data: requests
    });
});

const getAll = asyncHandler(async (req, res) => {
    const requests = await requestService.getAllRequests();

    res.status(200).json({
        success: true,
        message: "Requests fetched successfully",
        count: requests.length,
        data: requests
    });
});

const getOne = asyncHandler(async (req, res) => {
    const request = await requestService.getOneRequest(
        req.params.id,
        req.user
    );

    res.status(200).json({
        success: true,
        message: "Request fetched successfully",
        data: request
    });
});

const update = asyncHandler(async (req, res) => {
    const request = await requestService.updateRequest(
        req.params.id,
        req.user._id,
        req.body
    );

    res.status(200).json({
        success: true,
        message: "Draft updated successfully",
        data: request
    });
});

const submit = asyncHandler(async (req, res) => {
    const request = await requestService.submitRequest(
        req.params.id,
        req.user._id
    );

    res.status(200).json({
        success: true,
        message: "Request submitted successfully",
        data: request
    });
});

const discard = asyncHandler(async (req, res) => {
    await requestService.discardRequest(
        req.params.id,
        req.user._id
    );

    res.status(200).json({
        success: true,
        message: "Draft discarded successfully"
    });
});

const cancel = asyncHandler(async (req, res) => {
    const request = await requestService.cancelRequest(
        req.params.id,
        req.user._id
    );

    res.status(200).json({
        success: true,
        message: "Request cancelled successfully",
        data: request
    });
});

const decide = asyncHandler(async (req, res) => {
    const request = await requestService.decideRequest(
        req.params.id,
        req.user._id,
        req.body.status,
        req.body.remarks
    );

    res.status(200).json({
        success: true,
        message: `Request ${req.body.status.toLowerCase()} successfully`,
        data: request
    });
});

module.exports = {
    create,
    getMine,
    getAll,
    getOne,
    update,
    submit,
    discard,
    cancel,
    decide
};