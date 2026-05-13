const errorHandler = (err, req, res, next) => {
    console.error(err.stack);
    
    const statusCode = err.response?.status || 500;
    const message = err.response?.data?.error?.message?.value || err.message || 'Internal Server Error';

    res.status(statusCode).json({
        success: false,
        error: message
    });
};

module.exports = errorHandler;
