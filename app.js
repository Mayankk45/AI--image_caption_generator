const express = require("express");
const cookieparser = require("cookie-parser");
require("dotenv").config();
const userRouter = require("./routes/user.route");
const imageRouter = require("./routes/image.route");

const app = express();

app.use(express.json());
app.use(cookieparser());
app.use("/api", userRouter);
app.use("/api", imageRouter);

module.exports = app;
