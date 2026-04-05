const multer = require("multer");

// Store file in memory as a Buffer so we can save it directly to MongoDB
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
        cb(null, true); // Accept
    } else {
        cb(new Error("Only PDF files are allowed"), false); // Reject
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB max
});

module.exports = upload;