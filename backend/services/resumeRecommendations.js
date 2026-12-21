
const generateRecommendations = (resumeText, analysis) => {
    const text = resumeText.toLowerCase();
    const recommendations = [];

    // 1. Check project experience
    const hasProjects =
        text.includes("projects") ||
        text.includes("project experience") ||
        text.includes("academic project");

    if (!hasProjects) {
        recommendations.push({
            category: "Projects",
            priority: "High",
            message:
                "Consider adding an Academic Projects section. Describe the problem, technologies used, and your contribution."
        });
    }

    // 2. Check measurable achievements
    const hasNumbers = /\b\d+(\.\d+)?%?\b/.test(text);

    if (!hasNumbers) {
        recommendations.push({
            category: "Achievements",
            priority: "Medium",
            message:
                "Include measurable results where you can support them, such as processing time reduced or records analyzed. Do not invent numbers."
        });
    }

    // 3. Check action-oriented language
    const actionWords = [
        "developed",
        "implemented",
        "designed",
        "created",
        "built",
        "analyzed",
        "managed",
        "improved",
        "tested",
        "deployed"
    ];

    const hasActionWords = actionWords.some(word =>
        text.includes(word)
    );

    if (!hasActionWords) {
        recommendations.push({
            category: "Experience",
            priority: "Medium",
            message:
                "Start project and experience descriptions with clear action verbs such as Developed, Implemented, Designed, or Analyzed."
        });
    }

    // 4. Check education details
    if (!text.includes("education")) {
        recommendations.push({
            category: "Education",
            priority: "Medium",
            message:
                "Add an Education section with your degree, institution, and relevant academic details."
        });
    }

    // 5. Check technical skills
    if (analysis.missingSkills && analysis.missingSkills.length > 0) {
        recommendations.push({
            category: "Technical Skills",
            priority: "High",
            message:
                `The job description mentions ${analysis.missingSkills.join(", ")}. If you genuinely know any of these skills, consider highlighting them with relevant project or experience evidence.`
        });
    }

    // 6. Check resume length
    const wordCount = resumeText.trim().split(/\s+/).filter(Boolean).length;

    if (wordCount < 100) {
        recommendations.push({
            category: "Resume Content",
            priority: "High",
            message:
                "The extracted resume text is quite short. Check whether all pages were read correctly and include relevant education, skills, projects, and experience."
        });
    }

    if (wordCount > 1200) {
        recommendations.push({
            category: "Resume Content",
            priority: "Low",
            message:
                "Review your resume for repeated or less relevant information. Keep the content concise and focused on the target role."
        });
    }

    if (recommendations.length === 0) {
        recommendations.push({
            category: "Overall",
            priority: "Low",
            message:
                "The basic resume checks look good. Review the job-specific requirements and make sure your experience clearly supports the skills listed."
        });
    }

    return recommendations;
};

module.exports = { generateRecommendations };
