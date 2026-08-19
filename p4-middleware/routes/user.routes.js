const express = require("express");
const auth = require("../middleware/auth");
const validate = require("../middleware/validate");

const router = express.Router();

let users = [
  { id: 1, name: "Ankush" },
  { id: 2, name: "Riya" },
];

let nextId = 3; // counter, so a deleted id is never reused

router.get("/", (req, res) => {
  console.log("request id:", req.id); // came from the global middleware
  res.json(users);
});

router.get("/:id", (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "user not found" });
  res.json(user);
});

// validate runs first, then the handler
router.post("/", validate, (req, res) => {
  const user = { id: nextId++, name: req.body.name };
  users.push(user);
  res.status(201).json(user);
});

// auth first, then validate, then handler. order matters
router.put("/:id", auth, validate, (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "user not found" });
  user.name = req.body.name;
  res.json(user);
});

// destructive route so auth only
router.delete("/:id", auth, (req, res) => {
  const index = users.findIndex((u) => u.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: "user not found" });
  users.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
