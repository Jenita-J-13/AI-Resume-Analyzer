const mongoose = require("mongoose");

const analysisSchema = new mongoose.Schema(
    {   
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true
        },
        fileName: String,
        jobDescription: String,
        matchScore: Number,
        requiredSkills: [String],
        matchedSkills: [String],
        missingSkills: [String],
        resumeSkills: [String],
        suggestions: [String],
        recommendations: [
            {
                category: String,
                priority: String,
                message: String
            }
        ]
    },
    { timestamps: true }
);

module.exports = mongoose.model("Analysis", analysisSchema);