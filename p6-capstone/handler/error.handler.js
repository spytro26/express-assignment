// P5 - one place that formats every error

// my own error type so i can carry a status code with the message
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

// 4 params = express knows this is the error handler. never remove "next"
function errorHandler(err, req, res, next) {
  const status = err.statusCode || 500;

  res.status(status).json({
    success: false,
    message: err.message || "something went wrong",
  });
}

// runs when no route matched. pushes a 404 into the same handler
function notFound(req, res, next) {
  next(new AppError("route not found", 404));
}

module.exports = { AppError, errorHandler, notFound };
