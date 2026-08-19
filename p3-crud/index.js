// P3 - Full CRUD. Routes live in their own file now.

const express = require("express");
const userRoutes = require("./routes/user.routes");

const app = express();
app.use(express.json());

// mount the router. every route inside starts with /users
app.use("/users", userRoutes);

app.listen(3000, () => {
  console.log("P3 crud server on http://localhost:3000");
});
