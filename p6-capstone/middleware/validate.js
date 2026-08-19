const { AppError } = require("../handler/error.handler");

function validate(req, res, next) {
  if (!req.body.name || req.body.name.trim() === "") {
    return next(new AppError("name is required", 400));
  }
  next();
}

module.exports = validate;
