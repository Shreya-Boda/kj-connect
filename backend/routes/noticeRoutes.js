// const express = require("express");
// const router = express.Router();

// const {
//     getNotices,
//     createNotice,
//     markSeen
// } = require("../controllers/noticeController");

// router.get("/", getNotices);
// router.post("/", createNotice);
// router.post("/seen", markSeen);

// module.exports = router;
const express = require("express");
const router = express.Router();

const noticeController = require("../controllers/noticeController");

console.log("NOTICE ROUTES LOADED"); // 🔴 DEBUG

router.get("/", noticeController.getNotices);

module.exports = router;
