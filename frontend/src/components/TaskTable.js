import React from "react";
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Chip, IconButton,
    Tooltip, Typography, Box,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import { getDisplayStatus, formatDate } from "../utils/taskUtils";

const TaskTable = ({ tasks, onMarkAsDone, onEdit, onDelete, onDownload }) => {
    if (!tasks || tasks.length === 0) {
        return (
            <Box
                display="flex"
                justifyContent="center"
                alignItems="center"
                minHeight="70vh"
            >
                <Typography variant="h6" color="text.secondary">
                    No tasks found!
                </Typography>
            </Box>
        );
    }

    return (
        <TableContainer
            component={Paper}
            elevation={0}
            sx={{ mx: 2, mt: 2, border: "1px solid #e0e0e0", borderRadius: 1 }}
        >
            <Table>
                <TableHead>
                    <TableRow>
                        {["Title", "Description", "Deadline", "Status", "Action"].map((col) => (
                            <TableCell
                                key={col}
                                sx={{ fontWeight: 600, color: "#333", fontSize: "0.875rem" }}
                            >
                                {col}
                            </TableCell>
                        ))}
                    </TableRow>
                </TableHead>

                <TableBody>
                    {tasks.map((task) => {
                        const { label, badgeLabel, color } = getDisplayStatus(task);
                        const hasFile =
                            task.linkedFile && task.linkedFile.fileName;

                        return (
                            <TableRow
                                key={task._id}
                                hover
                                sx={{ "&:last-child td": { border: 0 } }}
                            >
                                {/* Title */}
                                <TableCell sx={{ fontSize: "0.875rem" }}>{task.title}</TableCell>

                                {/* Description */}
                                <TableCell sx={{ fontSize: "0.875rem", color: "#555" }}>
                                    {task.description}
                                </TableCell>

                                {/* Deadline + computed label */}
                                <TableCell>
                                    <Typography variant="body2">{formatDate(task.deadline)}</Typography>
                                    <Typography variant="caption" color="text.secondary">
                                        {label}
                                    </Typography>
                                </TableCell>

                                {/* Status badge */}
                                <TableCell>
                                    <Chip
                                        label={badgeLabel}
                                        color={color}
                                        size="small"
                                        sx={{
                                            fontWeight: 700,
                                            fontSize: "0.75rem",
                                            borderRadius: "999px",
                                            color: "#fff",
                                            backgroundColor:
                                                color === "success" ? "#2e7d32" : "#ed6c02",
                                        }}
                                    />
                                </TableCell>

                                {/* Actions */}
                                <TableCell>
                                    {/* Download PDF — only if file exists */}
                                    <Tooltip title={hasFile ? "Download PDF" : "No file attached"}>
                                        <span>
                                            <IconButton
                                                size="small"
                                                disabled={!hasFile}
                                                onClick={() => onDownload(task._id, task.linkedFile.fileName)}
                                                sx={{ color: hasFile ? "#1565c0" : "#bdbdbd" }}
                                            >
                                                <FileDownloadIcon fontSize="small" />
                                            </IconButton>
                                        </span>
                                    </Tooltip>

                                    {/* Mark as Done — only if status is TODO */}
                                    {task.status === "TODO" && (
                                        <Tooltip title="Mark as Done">
                                            <IconButton
                                                size="small"
                                                onClick={() => onMarkAsDone(task._id)}
                                                sx={{ color: "#2e7d32" }}
                                            >
                                                <CheckCircleIcon fontSize="small" />
                                            </IconButton>
                                        </Tooltip>
                                    )}

                                    {/* Edit */}
                                    <Tooltip title="Edit Task">
                                        <IconButton
                                            size="small"
                                            onClick={() => onEdit(task)}
                                            sx={{ color: "#7b1fa2" }}
                                        >
                                            <EditIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>

                                    {/* Delete */}
                                    <Tooltip title="Delete Task">
                                        <IconButton
                                            size="small"
                                            onClick={() => onDelete(task._id)}
                                            sx={{ color: "#c62828" }}
                                        >
                                            <DeleteIcon fontSize="small" />
                                        </IconButton>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
};

export default TaskTable;