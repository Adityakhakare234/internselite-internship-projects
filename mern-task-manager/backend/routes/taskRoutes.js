const express = require("express");
const router = express.Router();
const {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  toggleTaskCompletion,
  deleteTask,
  deleteCompletedTasks,
  getTaskStats,
} = require("../controllers/taskController");
const { protect } = require("../middleware/auth");
const { validateTask } = require("../middleware/validate");

// Every route below requires a valid JWT (protect middleware runs first)
router.use(protect);

router.get("/stats/summary", getTaskStats);
router.delete("/completed/all", deleteCompletedTasks);

router.route("/")
  .get(getTasks)
  .post(validateTask, createTask);

router.route("/:id")
  .get(getTaskById)
  .put(validateTask, updateTask)
  .delete(deleteTask);

router.patch("/:id/toggle", toggleTaskCompletion);

module.exports = router;
