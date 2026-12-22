const express = require("express");
const { rateLimit } = require("express-rate-limit");
const router = express.Router();

const {
    register,
    login
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const authRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        res.status(429).json({
            success: false,
            message: "Too many authentication attempts. Please try again later."
        });
    }
});

router.post("/register", authRateLimit, register);

router.post("/login", authRateLimit, login);

router.get("/me", protect, (req, res) => {
    res.json({
        success: true,
        user: req.user
    });
});

module.exports = router;