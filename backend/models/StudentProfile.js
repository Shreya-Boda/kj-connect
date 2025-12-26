const mongoose = require("mongoose");

const studentProfileSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    rollNumber: String,
    department: String,
    division: String,
    enrollment: String,
    contact: String
}, { timestamps: true });

module.exports = mongoose.model("StudentProfile", studentProfileSchema);
