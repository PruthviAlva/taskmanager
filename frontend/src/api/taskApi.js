import axios from "axios";

const BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api/tasks";

// Fetch all tasks
export const fetchTasks = () => axios.get(BASE_URL);

// Create a new task (FormData — supports optional PDF)
export const createTask = (formData) =>
    axios.post(BASE_URL, formData, {
        headers: { "Content-Type": "multipart/form-data" },
    });

// Update task fields (title, description, deadline)
export const updateTask = (id, data) => axios.put(`${BASE_URL}/${id}`, data);

// Mark a task as DONE
export const markTaskAsDone = (id) =>
    axios.patch(`${BASE_URL}/${id}/status`);

// Delete a task
export const deleteTask = (id) => axios.delete(`${BASE_URL}/${id}`);

// Download the linked PDF — returns a blob
export const downloadTaskFile = (id) =>
    axios.get(`${BASE_URL}/${id}/file`, { responseType: "blob" });