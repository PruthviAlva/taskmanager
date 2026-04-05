const Task = require("../models/task.model");

/**
 * Retrieve all tasks from the database
 */
const getAllTasks = async () => {
    return await Task.find().sort({ createdOn: -1 });
};

/**
 * Create a new task, optionally with a linked PDF file
 * @param {Object} taskData - { title, description, deadline }
 * @param {Object|null} file  - multer file object (req.file)
 */
const createTask = async (taskData, file = null) => {
    const { title, description, deadline } = taskData;

    const newTask = new Task({
        title,
        description,
        deadline: new Date(deadline),
    });

    if (file) {
        newTask.linkedFile = {
            data: file.buffer,
            contentType: file.mimetype,
            fileName: file.originalname,
        };
    }

    return await newTask.save();
};

/**
 * Update a task's title, description and/or deadline by ID
 * @param {string} id
 * @param {Object} updateData - { title, description, deadline }
 */
const updateTask = async (id, updateData) => {
    const { title, description, deadline } = updateData;

    const task = await Task.findById(id);
    if (!task) throw new Error("Task not found");

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (deadline !== undefined) task.deadline = new Date(deadline);

    return await task.save();
};

/**
 * Mark a task's status as DONE by ID
 * @param {string} id
 */
const markAsDone = async (id) => {
    const task = await Task.findById(id);
    if (!task) throw new Error("Task not found");

    task.status = "DONE";
    return await task.save();
};

/**
 * Delete a task by ID
 * @param {string} id
 */
const deleteTask = async (id) => {
    const task = await Task.findByIdAndDelete(id);
    if (!task) throw new Error("Task not found");
    return task;
};

/**
 * Retrieve the linked PDF file data of a task by ID
 * @param {string} id
 */
const getTaskFile = async (id) => {
    const task = await Task.findById(id).select("linkedFile");
    if (!task) throw new Error("Task not found");
    if (!task.linkedFile || !task.linkedFile.data) {
        throw new Error("No file attached to this task");
    }
    return task.linkedFile;
};

module.exports = {
    getAllTasks,
    createTask,
    updateTask,
    markAsDone,
    deleteTask,
    getTaskFile,
};