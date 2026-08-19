const { AppError } = require("../handler/error.handler");

function auth(req, res, next) {
  if (req.headers["authorization"] !== "secret123") {
    return next(new AppError("not allowed", 401)); // middleware uses next(err)
  }
  next();
}

module.exports = auth;
