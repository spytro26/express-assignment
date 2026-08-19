// P3 - 5 endpoints on an array in memory

const express = require("express");
const router = express.Router();

let users = [
  { id: 1, name: "Ankush" },
  { id: 2, name: "Riya" },
];

let nextId = 3; // counter, so a deleted id is never reused

// GET /users - list all
router.get("/", (req, res) => {
  res.json(users);
});

// GET /users/:id - one
router.get("/:id", (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "user not found" });
  res.json(user);
});

// POST /users - create -> 201
router.post("/", (req, res) => {
  const user = { id: nextId++, name: req.body.name };
  users.push(user);
  res.status(201).json(user);
});

// PUT /users/:id - update -> 200
router.put("/:id", (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "user not found" });
  user.name = req.body.name;
  res.json(user);
});

// DELETE /users/:id - delete -> 204 (no body)
router.delete("/:id", (req, res) => {
  const index = users.findIndex((u) => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "user not found" });
  users.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
