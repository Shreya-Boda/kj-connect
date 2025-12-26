const express = require("express");
const router = express.Router();
const User = require("../models/User");

/* =========================
   ADMIN LOGIN (already yours)
   ========================= */
router.post("/login", async (req, res) => {
    const { name, email, role } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
        user = await User.create({
            name,
            email,
            role,
            status: "PENDING"
        });

        return res.status(403).json({
            message: "Account pending approval"
        });
    }

    if (user.status !== "APPROVED") {
        return res.status(403).json({
            message: "Account pending approval"
        });
    }

    res.json({
        userId: user._id,
        role: user.role,
        email: user.email,
        name: user.name
    });
});

/* =========================
   NEW: FETCH PENDING STUDENTS
   ========================= */
router.get("/pending-students", async (req, res) => {
    const students = await User.find({
        role: "STUDENT",
        status: "PENDING"
    });

    res.json(students);
});

/* =========================
   NEW: APPROVE STUDENT
   ========================= */
router.put("/approve-student/:id", async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, {
        status: "APPROVED"
    });

    res.json({ message: "Student approved" });
});

module.exports = router;
