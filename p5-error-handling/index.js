// P5 - errors all end up in one function

const express = require("express");
const requestId = require("./middleware/request-id");
const userRoutes = require("./routes/user.routes");
const { errorHandler, notFound } = require("./handler/error.handler");

const app = express();

app.use(express.json());
app.use(requestId);

app.use("/users", userRoutes);

app.use(notFound); // no route matched -> 404
app.use(errorHandler); // must be the last one

app.listen(3000, () => {
  console.log("P5 error handling server on http://localhost:3000");
});
