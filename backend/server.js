
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");

const resumeRoutes = require("./routes/resumeRoutes");

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "AI Resume Analyzer Backend is Running!",
        status: "Success"
    });
});

// Health check API
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "Backend is healthy!"
    });
});

// Resume routes
app.use("/api/resume", resumeRoutes);

app.use("/api/auth", authRoutes);

// Handle upload and other request errors
app.use((err, req, res, next) => {
    console.error(err.message);

    if (err.name === "MulterError") {
        const message =
            err.code === "LIMIT_FILE_SIZE"
                ? "File size must be less than 5 MB."
                : err.message;

        return res.status(400).json({
            success: false,
            message
        });
    }

    if (err.message === "Only PDF and DOCX files are allowed.") {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal server error."
    });
});

// Start server
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});