const express = require("express");
const taskRouter = express.Router();

const {
  getAllTasks,
  getOneTask,
  addTask,
  updateTask,
  deleteTask,
  toggleTaskStatus,
  countCompletedTasks,
} = require("../controller/task.controller");

taskRouter.get("/get_all_tasks", getAllTasks);
taskRouter.get("/get_one_task/:id", getOneTask);
taskRouter.post("/add_task", addTask);
taskRouter.put("/update_task/:id", updateTask);
taskRouter.delete("/delete_task/:id", deleteTask);
taskRouter.patch("/toggle_status/:id", toggleTaskStatus);
taskRouter.get("/count_completed", countCompletedTasks);

module.exports = taskRouter;