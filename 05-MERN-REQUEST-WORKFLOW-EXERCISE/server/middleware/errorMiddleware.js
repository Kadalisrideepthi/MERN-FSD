const errorMiddleware = (err, req, res, next) => {
    console.error(err.stack);

    // Mongoose validation errors
    if (err.name === "ValidationError") {
        const errors = Object.values(err.errors).map(
            item => item.message
        );

        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors
        });
    }

    // Duplicate email error
    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "Email already exists"
        });
    }

    // Custom errors
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message
        });
    }

    // Unexpected errors
    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

module.exports = errorMiddleware;