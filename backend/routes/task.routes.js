const express = require("express");
const router = express.Router();

const taskController = require("../controllers/task.controller");
const upload = require("../middleware/upload");

// ┌─────────────────────────────────────────────────────────────────┐
// │  Route            │ Method │ Controller       │ Description     │
// ├───────────────────┼────────┼──────────────────┼─────────────────┤
// │ /                 │ GET    │ getAllTasks      │ List all tasks  │
// │ /                 │ POST   │ createTask       │ Create task     │
// │ /:id              │ PUT    │ updateTask       │ Edit task       │
// │ /:id/status       │ PATCH  │ markAsDone       │ Mark as DONE    │
// │ /:id              │ DELETE │ deleteTask       │ Remove task     │
// │ /:id/file         │ GET    │ downloadFile     │ Download PDF    │
// └─────────────────────────────────────────────────────────────────┘

router.get("/", taskController.getAllTasks);

// upload.single("file") runs multer BEFORE createTask controller
router.post("/", upload.single("file"), taskController.createTask);

router.put("/:id", taskController.updateTask);

router.patch("/:id/status", taskController.markAsDone);

router.delete("/:id", taskController.deleteTask);

router.get("/:id/file", taskController.downloadFile);

module.exports = router;