const express = require("express");
const Task = require("../models/task");

const router = express.Router();

/**
 * GET /api/tasks
 * Filtering, Pagination, Sorting
 */
router.get("/", async (req, res, next) => {
  try {
    const { completed, page = 1, limit = 10, sort } = req.query;

    let filter = {};
    if (completed !== undefined) {
      filter.completed = completed === "true";
    }

    let sortOption = {};
    if (sort === "title") {
      sortOption.title = 1;
    } else {
      sortOption.createdAt = -1; // newest first
    }

    const tasks = await Task.find(filter)
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/tasks/:id
 */
router.get("/:id", async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/tasks
 */
router.post("/", async (req, res, next) => {
  try {
    const task = await Task.create(req.body);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
});
