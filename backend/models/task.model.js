const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Title is required"],
        trim: true,
    },
    description: {
        type: String,
        required: [true, "Description is required"],
        trim: true,
    },
    status: {
        type: String,
        enum: ["TODO", "DONE"],
        default: "TODO",
    },
    linkedFile: {
        data: { type: Buffer },
        contentType: { type: String },
        fileName: { type: String },
    },
    createdOn: {
        type: Date,
        default: Date.now,
        required: true,
    },
    deadline: {
        type: Date,
        required: [true, "Deadline is required"],
    },
});

module.exports = mongoose.model("Task", taskSchema);