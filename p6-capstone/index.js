// P6 - capstone. filtering + pagination + helmet + cors

const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const requestId = require("./middleware/request-id");
const userRoutes = require("./routes/user.routes");
const { errorHandler, notFound } = require("./handler/error.handler");

const app = express();

app.use(helmet()); // sets safe response headers
app.use(cors()); // lets the browser call this api from another origin
app.use(express.json());
app.use(requestId);

app.use("/users", userRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(3000, () => {
  console.log("P6 capstone server on http://localhost:3000");
});
