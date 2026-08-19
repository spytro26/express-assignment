// global middleware - runs on every request
// puts req.id on the request and sends it back in a header

function requestId(req, res, next) {
  req.id = Math.random().toString(36).slice(2, 8); // small random id
  res.setHeader("X-Request-Id", req.id);
  next(); // must call next or request hangs
}

module.exports = requestId;
