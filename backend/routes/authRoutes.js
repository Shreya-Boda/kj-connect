const express = require("express");
const router = express.Router();

console.log("=== AUTH ROUTES FILE LOADED ===");

const User = require("../models/User");
const StudentProfile = require("../models/StudentProfile");

router.post("/register-student", async (req, res) => {
    try {
        const {
            name,
            email,
            rollNumber,
            department,
            division,
            enrollment,
            contact
        } = req.body;

        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ message: "User already exists" });
        }

        user = await User.create({
            name,
            email,
            role: "STUDENT",
            status: "PENDING"
        });

        await StudentProfile.create({
            userId: user._id,
            rollNumber,
            department,
            division,
            enrollment,
            contact
        });

        res.json({
            message: "Registration successful. Wait for admin approval."
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/login", async (req, res) => {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    if (user.status !== "APPROVED") {
        return res.status(403).json({ message: "Account pending approval" });
    }

    res.json({
        userId: user._id,
        role: user.role,
        email: user.email,
        name: user.name
    });
});

module.exports = router;
