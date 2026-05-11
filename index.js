const express = require("express");
const cors = require("cors");
const taskRouter = require("./router/task.routes");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// router
app.use("/tasks", taskRouter);

app.listen(PORT)
