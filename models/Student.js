const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: String,
    rollNo: {
        type: Number,
        unique: true
    },
    mark1: Number,
    mark2: Number,
    mark3: Number,
    total: Number,
    percentage: Number,
    grade: String
});

module.exports = mongoose.model("Student", studentSchema);