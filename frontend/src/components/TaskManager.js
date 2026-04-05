import React, { useState, useEffect, useCallback } from "react";
import { Box, Fab, CircularProgress, Snackbar, Alert } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import TaskTable from "./TaskTable";
import TaskModal from "./TaskModal";
import {
    fetchTasks,
    createTask,
    updateTask,
    markTaskAsDone,
    deleteTask,
    downloadTaskFile,
} from "../api/taskApi";

const TaskManager = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    // Modal state
    const [modalOpen, setModalOpen] = useState(false);
    const [editTask, setEditTask] = useState(null); // null = Add mode, task object = Edit mode

    // Snackbar (toast) state
    const [toast, setToast] = useState({ open: false, message: "", severity: "success" });

    const showToast = (message, severity = "success") =>
        setToast({ open: true, message, severity });

    // ── Fetch all tasks ─────────────────────────────────────────────
    const loadTasks = useCallback(async () => {
        try {
            setLoading(true);
            const res = await fetchTasks();
            setTasks(res.data.data);
        } catch (err) {
            showToast("Failed to fetch tasks", "error");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadTasks();
    }, [loadTasks]);

    // ── Open modal ──────────────────────────────────────────────────
    const handleOpenAdd = () => {
        setEditTask(null);
        setModalOpen(true);
    };

    const handleOpenEdit = (task) => {
        setEditTask(task);
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setEditTask(null);
    };

    // ── Save (Add or Edit) ──────────────────────────────────────────
    const handleSave = async (formData, taskId) => {
        try {
            if (taskId) {
                // Edit mode — PUT with plain JSON (no file change on edit per design)
                const data = {
                    title: formData.get("title"),
                    description: formData.get("description"),
                    deadline: formData.get("deadline"),
                };
                await updateTask(taskId, data);
                showToast("Task updated successfully");
            } else {
                // Add mode — POST with FormData (supports optional PDF)
                await createTask(formData);
                showToast("Task created successfully");
            }
            handleCloseModal();
            loadTasks();
        } catch (err) {
            showToast(err.response?.data?.message || "Operation failed", "error");
        }
    };

    // ── Mark as Done ────────────────────────────────────────────────
    const handleMarkAsDone = async (id) => {
        try {
            await markTaskAsDone(id);
            showToast("Task marked as done");
            loadTasks();
        } catch (err) {
            showToast("Failed to update task status", "error");
        }
    };

    // ── Delete ──────────────────────────────────────────────────────
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) return;
        try {
            await deleteTask(id);
            showToast("Task deleted");
            loadTasks();
        } catch (err) {
            showToast("Failed to delete task", "error");
        }
    };

    // ── Download PDF ─────────────────────────────────────────────────
    const handleDownload = async (id, fileName) => {
        try {
            const res = await downloadTaskFile(id);
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", fileName || "task-file.pdf");
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
        } catch (err) {
            showToast("Failed to download file", "error");
        }
    };

    // ── Render ───────────────────────────────────────────────────────
    return (
        <Box sx={{ minHeight: "100vh", backgroundColor: "#fafafa", pb: 10 }}>
            {loading ? (
                <Box display="flex" justifyContent="center" alignItems="center" minHeight="70vh">
                    <CircularProgress />
                </Box>
            ) : (
                <TaskTable
                    tasks={tasks}
                    onMarkAsDone={handleMarkAsDone}
                    onEdit={handleOpenEdit}
                    onDelete={handleDelete}
                    onDownload={handleDownload}
                />
            )}

            {/* Floating Add Button */}
            <Fab
                color="primary"
                aria-label="add task"
                onClick={handleOpenAdd}
                sx={{
                    position: "fixed",
                    bottom: 24,
                    right: 24,
                    backgroundColor: "#1976d2",
                }}
            >
                <AddIcon />
            </Fab>

            {/* Add / Edit Modal */}
            <TaskModal
                open={modalOpen}
                onClose={handleCloseModal}
                onSave={handleSave}
                editTask={editTask}
            />

            {/* Toast Notifications */}
            <Snackbar
                open={toast.open}
                autoHideDuration={3000}
                onClose={() => setToast((t) => ({ ...t, open: false }))}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert
                    onClose={() => setToast((t) => ({ ...t, open: false }))}
                    severity={toast.severity}
                    variant="filled"
                >
                    {toast.message}
                </Alert>
            </Snackbar>
        </Box>
    );
};

export default TaskManager;