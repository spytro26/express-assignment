// P2 - Same API as P1 but with express.
// Same 3 routes. Way less code.

const express = require("express");
const app = express();

app.use(express.json()); // this one line replaces the whole stream reading of P1

let users = [
  { id: 1, name: "Ankush" },
  { id: 2, name: "Riya" },
];

app.get("/users", (req, res) => {
  res.json(users);
});

app.get("/users/:id", (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "user not found" });
  res.json(user);
});

app.post("/users", (req, res) => {
  const user = { id: users.length + 1, name: req.body.name };
  users.push(user);
  res.status(201).json(user);
});

app.listen(3000, () => {
  console.log("P2 express server on http://localhost:3000");
});
