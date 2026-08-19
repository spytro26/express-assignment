// runs before create and update, so the handler gets clean data

function validate(req, res, next) {
  const name = req.body.name;

  if (!name || name.trim() === "") {
    return res.status(400).json({ message: "name is required" });
  }

  next();
}

module.exports = validate;
