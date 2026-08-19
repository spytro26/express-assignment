// no try/catch anywhere. no res.status(404) anywhere. just throw.

const express = require("express");
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");
const { AppError } = require("../handler/error.handler");

const router = express.Router();

let users = [
  { id: 1, name: "Ankush" },
  { id: 2, name: "Riya" },
];

let nextId = 3; // counter, so a deleted id is never reused

// small helper so i dont repeat the find + throw
function findUser(id) {
  const user = users.find((u) => u.id === Number(id));
  if (!user) throw new AppError("user not found", 404);
  return user;
}

router.get("/", (req, res) => {
  res.json(users);
});

router.get("/:id", (req, res) => {
  res.json(findUser(req.params.id)); // throw inside goes straight to the handler
});

router.post("/", validate, (req, res) => {
  const user = { id: nextId++, name: req.body.name };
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
