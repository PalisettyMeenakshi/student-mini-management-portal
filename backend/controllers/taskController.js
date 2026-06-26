const Task = require("../models/Task");

// Get Tasks
const getTasks = async (req, res, next) => {
  try {
    const { search, status, sort } = req.query;

    let query = {};

    // Search
    if (search) {
      query.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          description: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Filter
    if (status && status !== "All") {
      query.status = status;
    }

    // Sort
    let sortOption = { createdAt: -1 };

    if (sort === "oldest") {
      sortOption = { createdAt: 1 };
    }

    const tasks = await Task.find(query).sort(sortOption);

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
};

// Create Task
const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;

    if (!title || title.trim() === "") {
      res.status(400);
      throw new Error("Task title is required");
    }

    if (
      status &&
      !["Pending", "In Progress", "Completed"].includes(status)
    ) {
      res.status(400);
      throw new Error("Invalid task status");
    }

    const task = await Task.create({
      title: title.trim(),
      description,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Task Created Successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};

// Update Task
const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;
    task.status = req.body.status || task.status;

    await task.save();

    res.json({
      success: true,
      message: "Task Updated Successfully",
      task,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Task
const deleteTask = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error("Task not found");
    }

    await task.deleteOne();

    res.json({
      success: true,
      message: "Task Deleted Successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTasks,
  createTask,
 updateTask,
  deleteTask,
};