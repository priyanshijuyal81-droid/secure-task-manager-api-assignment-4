const express = require("express");
const Task = require("../models/task");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* CREATE TASK */
router.post("/", auth, async (req, res) => {
  try {
    const task = await Task.create({
      ...req.body,
      owner: req.user,
    });
    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

/* GET USER TASKS */
router.get("/", auth, async (req, res) => {
  const tasks = await Task.find({ owner: req.user });
  res.json(tasks);
});

/* UPDATE TASK */
router.put("/:id", auth, async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, owner: req.user },
    req.body,
    { new: true }
  );

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json(task);
});

/* DELETE TASK */
router.delete("/:id", auth, async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    owner: req.user,
  });

  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  res.json({ message: "Task deleted" });
});

module.exports = router;