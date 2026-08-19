// P6 - same as P5 but the list route can filter and paginate

const express = require("express");
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const { AppError } = require("../handler/error.handler");

const router = express.Router();

// more users so pagination is visible
let users = [];
for (let i = 1; i <= 25; i++) {
  users.push({ id: i, name: "user" + i, active: i % 2 === 0 });
}

let nextId = 26; // counter, so a deleted id is never reused

function findUser(id) {
  const user = users.find((u) => u.id === Number(id));
  if (!user) throw new AppError("user not found", 404);
  return user;
}

// GET /users?active=true&page=1&limit=10
router.get("/", (req, res) => {
  const { active, page = 1, limit = 10 } = req.query; // query values are strings

  let result = users;

  // filter first
  if (active !== undefined) {
    result = result.filter((u) => u.active === (active === "true"));
  }

  const total = result.length; // total is after filter, before slice

  const pageNum = Number(page);
  const limitNum = Number(limit);
  if (pageNum < 1 || limitNum < 1) throw new AppError("bad page or limit", 400);

  // page 1 -> skip 0, page 2 -> skip limit, and so on
  const start = (pageNum - 1) * limitNum;
  const data = result.slice(start, start + limitNum);

  res.json({ data, page: pageNum, limit: limitNum, total });
});

router.get("/:id", (req, res) => {
  res.json(findUser(req.params.id));
});

router.post("/", validate, (req, res) => {
  const user = { id: nextId++, name: req.body.name, active: true };
  users.push(user);
  res.status(201).json(user);
});

router.put("/:id", auth, validate, (req, res) => {
  const user = findUser(req.params.id);
  user.name = req.body.name;
  res.json(user);
});

router.delete("/:id", auth, (req, res) => {
  const user = findUser(req.params.id);
  users.splice(users.indexOf(user), 1);
  res.status(204).send();
});

module.exports = router;
