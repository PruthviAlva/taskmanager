/**
 * Computes the display status of a task based on its DB status and dates.
 *
 * Rules:
 *  - Before/on deadline + status TODO  → "In Progress"
 *  - After deadline   + status TODO    → "Failed"
 *  - status DONE      + before deadline → "In Progress" (still counts as done early — shown as DONE badge)
 *  - status DONE      + after deadline  → "Achieved"
 *
 * The function returns an object: { label, color }
 * so the UI can render the correct chip colour.
 */
export const getDisplayStatus = (task) => {
    const now = new Date();
    const deadline = new Date(task.deadline);
    const isPastDeadline = now > deadline;

    if (task.status === "DONE") {
        return isPastDeadline
            ? { label: "Achieved", badgeLabel: "DONE", color: "success" }   // green
            : { label: "In Progress", badgeLabel: "DONE", color: "success" }; // green (marked done before deadline)
    }

    // status is TODO
    return isPastDeadline
        ? { label: "Failed", badgeLabel: "TODO", color: "warning" }   // orange
        : { label: "In Progress", badgeLabel: "TODO", color: "warning" }; // orange
};

/**
 * Format a date string to DD/MM/YYYY
 */
export const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
};

/**
 * Format a date to the value expected by <input type="date"> → YYYY-MM-DD
 */
export const toInputDateValue = (dateStr) => {
    const date = new Date(dateStr);
    return date.toISOString().split("T")[0];
};