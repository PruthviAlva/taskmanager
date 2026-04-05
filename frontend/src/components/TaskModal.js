import React, { useState, useEffect } from "react";
import {
    Dialog, DialogContent, DialogActions,
    TextField, Button, Box, Typography,
} from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { toInputDateValue } from "../utils/taskUtils";

const INITIAL_FORM = { title: "", description: "", deadline: "" };
const INITIAL_ERRORS = { title: "", description: "", deadline: "" };

const TaskModal = ({ open, onClose, onSave, editTask }) => {
    const isEditMode = Boolean(editTask);

    const [form, setForm] = useState(INITIAL_FORM);
    const [errors, setErrors] = useState(INITIAL_ERRORS);
    const [selectedFile, setSelectedFile] = useState(null);

    // Pre-fill form when editing
    useEffect(() => {
        if (editTask) {
            setForm({
                title: editTask.title || "",
                description: editTask.description || "",
                deadline: editTask.deadline ? toInputDateValue(editTask.deadline) : "",
            });
        } else {
            setForm(INITIAL_FORM);
        }
        setErrors(INITIAL_ERRORS);
        setSelectedFile(null);
    }, [editTask, open]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type !== "application/pdf") {
            alert("Only PDF files are allowed.");
            return;
        }
        setSelectedFile(file || null);
    };

    const validate = () => {
        const newErrors = { ...INITIAL_ERRORS };
        let valid = true;
        if (!form.title.trim()) {
            newErrors.title = "Title is required";
            valid = false;
        }
        if (!form.description.trim()) {
            newErrors.description = "Description is required";
            valid = false;
        }
        if (!form.deadline) {
            newErrors.deadline = "Deadline is required";
            valid = false;
        }
        setErrors(newErrors);
        return valid;
    };

    const handleSubmit = () => {
        if (!validate()) return;

        // Always submit as FormData (supports file + text in one request)
        const formData = new FormData();
        formData.append("title", form.title.trim());
        formData.append("description", form.description.trim());
        formData.append("deadline", form.deadline);
        if (selectedFile) {
            formData.append("file", selectedFile);
        }

        onSave(formData, editTask?._id);
    };

    const handleClose = () => {
        setForm(INITIAL_FORM);
        setErrors(INITIAL_ERRORS);
        setSelectedFile(null);
        onClose();
    };

    return (
        <Dialog open={open} onClose={handleClose} maxWidth="xs" fullWidth>
            <DialogContent sx={{ pt: 3, pb: 1, px: 3 }}>
                {/* Title */}
                <TextField
                    name="title"
                    label="Title *"
                    variant="outlined"
                    fullWidth
                    size="small"
                    value={form.title}
                    onChange={handleChange}
                    error={Boolean(errors.title)}
                    helperText={errors.title}
                    sx={{ mb: 2 }}
                />

                {/* Description */}
                <TextField
                    name="description"
                    label="Description *"
                    variant="outlined"
                    fullWidth
                    size="small"
                    value={form.description}
                    onChange={handleChange}
                    error={Boolean(errors.description)}
                    helperText={errors.description}
                    sx={{ mb: 2 }}
                />

                {/* Deadline */}
                <TextField
                    name="deadline"
                    label="Deadline *"
                    type="date"
                    variant="outlined"
                    fullWidth
                    size="small"
                    value={form.deadline}
                    onChange={handleChange}
                    error={Boolean(errors.deadline)}
                    helperText={errors.deadline}
                    InputLabelProps={{ shrink: true }}
                    sx={{ mb: 2 }}
                />

                {/* PDF Upload — only on Add mode */}
                {!isEditMode && (
                    <Box>
                        <Button
                            variant="outlined"
                            component="label"
                            startIcon={<UploadFileIcon />}
                            size="small"
                            sx={{
                                borderColor: "#1976d2",
                                color: "#1976d2",
                                textTransform: "uppercase",
                                fontWeight: 600,
                                fontSize: "0.75rem",
                            }}
                        >
                            Upload PDF
                            <input
                                type="file"
                                accept="application/pdf"
                                hidden
                                onChange={handleFileChange}
                            />
                        </Button>
                        {selectedFile && (
                            <Typography
                                variant="caption"
                                display="block"
                                sx={{ mt: 0.5, color: "#555" }}
                            >
                                {selectedFile.name}
                            </Typography>
                        )}
                    </Box>
                )}
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2, justifyContent: "space-between" }}>
                <Button onClick={handleClose} sx={{ color: "#1976d2" }}>
                    CANCEL
                </Button>
                <Button
                    variant="contained"
                    onClick={handleSubmit}
                    sx={{ backgroundColor: "#1976d2" }}
                >
                    {isEditMode ? "UPDATE" : "SAVE"}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default TaskModal;