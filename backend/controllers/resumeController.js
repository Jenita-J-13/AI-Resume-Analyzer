const { extractResumeText } = require("../services/resumeParser");
const { analyzeResume } = require("../services/jobMatcher");
const { generateRecommendations } = require("../services/resumeRecommendations");
const Analysis = require("../models/Analysis");

const uploadResume = async (req, res) => {
    try {
        const body = req.body && typeof req.body === "object" ? req.body : {};
        const { jobDescription } = body;

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a resume."
            });
        }

        if (typeof jobDescription !== "string" || !jobDescription.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a job description."
            });
        }

        if (!Buffer.isBuffer(req.file.buffer) || req.file.buffer.length === 0) {
            return res.status(400).json({
                success: false,
                message: "The uploaded resume is empty."
            });
        }

        let extractedText;
        try {
            extractedText = await extractResumeText(req.file);
        } catch {
            return res.status(400).json({
                success: false,
                message: "Unable to read the resume. Upload a valid, text-based PDF or DOCX file."
            });
        }

        if (!extractedText || !extractedText.trim()) {
            return res.status(400).json({
                success: false,
                message: "No readable text found."
            });
        }

        const analysis = analyzeResume(
            extractedText,
            jobDescription
        );

        analysis.recommendations = generateRecommendations(
            extractedText,
            analysis
        );

        const savedAnalysis = await Analysis.create({
            fileName: req.file.originalname,
            jobDescription,
            ...analysis,
            user: req.user._id
        });

        res.status(200).json({
            success: true,
            message: "Resume analyzed and saved successfully!",
            analysisId: savedAnalysis._id,
            analysis
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Unable to analyze the resume."
        });
    }
};

const getHistory = async (req, res) => {
    try {
        const history = await Analysis.find({
            user: req.user._id
        }).sort({ createdAt: -1 });

        res.json({
            success: true,
            history
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to retrieve history."
        });
    }
};

const deleteAnalysis = async (req, res) => {
    if (!/^[a-f\d]{24}$/i.test(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: "Invalid analysis ID."
        });
    }

    try {
        const deleted = await Analysis.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Analysis not found."
            });
        }

        res.json({
            success: true,
            message: "Analysis deleted successfully."
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Unable to delete analysis."
        });
    }
};

module.exports = {
    uploadResume,
    getHistory,
    deleteAnalysis
};