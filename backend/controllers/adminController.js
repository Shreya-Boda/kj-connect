const User = require("../models/User");

/* Get all pending users */
exports.getPendingUsers = async (req, res) => {
    const users = await User.find({ status: "PENDING" });
    res.json(users);
};

/* Approve a user */
exports.approveUser = async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, {
        status: "APPROVED"
    });

    res.json({ message: "User approved successfully" });
};
