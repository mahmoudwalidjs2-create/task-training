import { Request, Response } from "express";
import { taskInputSchema } from "../schema/schema";
import TaskModel from "../model/model";

const addTask = async (req: Request, res: Response) => {
  try {
    const { title, description, userDetails } = taskInputSchema.parse(req.body);

    const clientIP =
      (req.headers["x-forwarded-for"] as string)?.split(",")[0]?.trim() ||
      req.socket.remoteAddress ||
      "Unknown";

    const now = new Date();

    const newTask = {
      title,
      description,
      done: false,
      createdAt: now,
      updatedAt: now,
      userDetails: {
        ...userDetails,
        publicIp: clientIP,
      },
    };

    await TaskModel.create(newTask);

    res.status(201).json({
      message: "Task added successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(400).json({
      message: "Validation Failed",
      error: error instanceof Error ? error.message : error,
    });
  }
};

// get all tasks
const getAllTasks = async (_req: Request, res: Response) => {
  try {
    const tasks = await TaskModel.find();
    res.status(200).json(tasks);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

const updateFinishTask = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const task = await TaskModel.findById(id);

    if (!task) {
      res.status(404).json({
        message: "Task not found",
      });
      return;
    }

    task.done = !task.done;
    task.updatedAt = new Date();

    await task.save();

    res.status(200).json({
      message: "Task updated successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export { addTask, getAllTasks, updateFinishTask };
