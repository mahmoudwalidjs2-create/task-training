import express from "express";
import {
  addTask,
  getAllTasks,
  updateFinishTask,
} from "../controller/controller";

const taskRouter = express.Router();

taskRouter.post("/add-task", addTask);
taskRouter.get("/get-all-tasks", getAllTasks);
taskRouter.patch("/update-finish-task/:id", updateFinishTask);

export default taskRouter;

// /api/add-task
// /api/get-all-tasks
// /api/update-finish-task/68b1fe252ffd68aa2c2856e0
