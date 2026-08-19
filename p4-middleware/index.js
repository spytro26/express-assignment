// P4 - middleware in 3 places: global, route level, and before create/update

const express = require("express");
const requestId = require("./middleware/request-id");
const userRoutes = require("./routes/user.routes");

const app = express();

app.use(express.json()); // express own middleware
app.use(requestId); // global, runs for every request

app.use("/users", userRoutes);

app.listen(3000, () => {
  console.log("P4 middleware server on http://localhost:3000");
});
