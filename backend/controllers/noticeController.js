const Notice = require("../models/Notice");

// TEST CONTROLLER (IMPORTANT)
exports.getNotices = async (req, res) => {
    try {
        const notices = await Notice.find();
        res.status(200).json(notices);
    } catch (error) {
        console.error("Error in getNotices:", error);
        res.status(500).json({ message: "Error fetching notices" });
    }
};

exports.createNotice = async (req, res) => {
    try {
        const notice = await Notice.create(req.body);
        res.status(201).json(notice);
    } catch (error) {
        console.error("Error in createNotice:", error);
        res.status(500).json({ message: "Error creating notice" });
    }
};

exports.markSeen = async (req, res) => {
    try {
        const { noticeId, userId } = req.body;

        await Notice.findByIdAndUpdate(noticeId, {
            $addToSet: { seenBy: userId }
        });

        res.status(200).json({ message: "Marked as seen" });
    } catch (error) {
        console.error("Error in markSeen:", error);
        res.status(500).json({ message: "Error marking seen" });
    }
};
