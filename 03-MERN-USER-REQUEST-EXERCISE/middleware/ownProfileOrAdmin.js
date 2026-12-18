
const ownProfileOrAdmin = (req, res, next) => {
    const requestedId = req.params.id;

    if (
        req.user.role === "ADMIN" ||
        req.user._id.toString() === requestedId
    ) {
        return next();
    }

    return res.status(403).json({
        message: "Forbidden: you can only access your own profile"
    });
};

module.exports = ownProfileOrAdmin;
