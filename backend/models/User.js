const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    role: String, // STUDENT, FACULTY, COMMITTEE, ADMIN
    status: {
        type: String,
        default: "PENDING" // PENDING | APPROVED
    }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
