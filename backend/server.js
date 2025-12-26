console.log("=== SERVER FILE LOADED ===");

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const noticeRoutes = require("./routes/noticeRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Atlas connected"))
.catch(err => console.error(err));



app.use("/api/notices", noticeRoutes);
app.use("/api/auth", authRoutes);

app.get("/test", (req, res) => {
    res.send("SERVER FILE IS WORKING");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
