const taskService = require("../services/task.service");

/**
 * GET /api/tasks
 * Fetch all tasks → taskService.getAllTasks()
 */
const getAllTasks = async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();
        res.status(200).json({ success: true, data: tasks });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

/**
 * POST /api/tasks
 * Create a new task (with optional PDF) → taskService.createTask()
 * Expects multipart/form-data: { title, description, deadline, file? }
 */
const createTask = async (req, res) => {
    try {
        const task = await taskService.createTask(req.body, req.file || null);
        res.status(201).json({ success: true, data: task });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

/**
 * PUT /api/tasks/:id
 * Update task title, description, deadline → taskService.updateTask()
 */
const updateTask = async (req, res) => {
    try {
        const task = await taskService.updateTask(req.params.id, req.body);
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        const status = error.message === "Task not found" ? 404 : 400;
        res.status(status).json({ success: false, message: error.message });
    }
};

/**
 * PATCH /api/tasks/:id/status
 * Mark a task as DONE → taskService.markAsDone()
 */
const markAsDone = async (req, res) => {
    try {
        const task = await taskService.markAsDone(req.params.id);
        res.status(200).json({ success: true, data: task });
    } catch (error) {
        const status = error.message === "Task not found" ? 404 : 400;
        res.status(status).json({ success: false, message: error.message });
    }
};

/**
 * DELETE /api/tasks/:id
 * Delete a task → taskService.deleteTask()
 */
const deleteTask = async (req, res) => {
    try {
        await taskService.deleteTask(req.params.id);
        res.status(200).json({ success: true, message: "Task deleted successfully" });
    } catch (error) {
        const status = error.message === "Task not found" ? 404 : 500;
        res.status(status).json({ success: false, message: error.message });
    }
};

/**
 * GET /api/tasks/:id/file
 * Download the PDF linked to a task → taskService.getTaskFile()
 */
const downloadFile = async (req, res) => {
    try {
        const linkedFile = await taskService.getTaskFile(req.params.id);
        res.set("Content-Type", linkedFile.contentType);
        res.set(
            "Content-Disposition",
            `attachment; filename="${linkedFile.fileName}"`
        );
        res.send(linkedFile.data);
    } catch (error) {
        const status = error.message.includes("not found") ? 404 : 400;
        res.status(status).json({ success: false, message: error.message });
    }
};

module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    markAsDone,
    deleteTask,
    downloadFile,
};