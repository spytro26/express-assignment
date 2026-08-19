// route level middleware - only put on DELETE and PUT
// checks a fake token in the header

function auth(req, res, next) {
  const token = req.headers["authorization"];

  if (token !== "secret123") {
    return res.status(401).json({ message: "not allowed" });
  }

  next();
}

module.exports = auth;
