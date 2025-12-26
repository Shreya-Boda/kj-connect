const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema({
    title: String,
    content: String,
    postedBy: String,

    departments: [String],
    years: [String],

    seenBy: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]
}, { timestamps: true });

module.exports = mongoose.model("Notice", noticeSchema);
