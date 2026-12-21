
const skillDatabase = require("./skillDatabase");

// Check whether a skill or its alternative name exists in text
const containsSkill = (text, alias) => {
    const escapedAlias = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const pattern = new RegExp(
        `(^|[^a-z0-9])${escapedAlias}($|[^a-z0-9])`,
        "i"
    );

    return pattern.test(text);
};

// Find recognized skills in a given text
const extractSkills = (text) => {
    const normalizedText = text.toLowerCase();

    const foundSkills = [];

    for (const [skill, aliases] of Object.entries(skillDatabase)) {
        const found = aliases.some(alias =>
            containsSkill(normalizedText, alias.toLowerCase())
        );

        if (found) {
            foundSkills.push(skill);
        }
    }

    return foundSkills;
};

// Analyze resume against job description
const analyzeResume = (resumeText, jobDescription) => {

    // Extract skills from both documents
    const resumeSkills = extractSkills(resumeText);
    const jobSkills = extractSkills(jobDescription);

    // Find matched skills
    const matchedSkills = jobSkills.filter(skill =>
        resumeSkills.includes(skill)
    );

    // Find missing skills
    const missingSkills = jobSkills.filter(skill =>
        !resumeSkills.includes(skill)
    );

    // Calculate skill match score
    const skillMatchScore = jobSkills.length === 0
        ? 0
        : Math.round(
            (matchedSkills.length / jobSkills.length) * 100
        );

    // Generate suggestions
    const suggestions = [];

    if (jobSkills.length === 0) {
        suggestions.push(
            "No recognized technical skills were found in the job description. Try providing more specific skill requirements."
        );
    } else if (missingSkills.length > 0) {
        suggestions.push(
            `Review these job-related skills: ${missingSkills.join(", ")}. Include them in your resume only if you genuinely possess them.`
        );
    }

    if (matchedSkills.length > 0) {
        suggestions.push(
            `Your resume already mentions ${matchedSkills.length} of the recognized skills required by this job.`
        );
    }

    if (skillMatchScore < 50 && jobSkills.length > 0) {
        suggestions.push(
            "Consider improving how your relevant skills and project experience are presented."
        );
    } else if (skillMatchScore >= 50 && skillMatchScore < 80) {
        suggestions.push(
            "Your resume has a reasonable skill match. Review the missing requirements and add relevant project evidence where appropriate."
        );
    } else if (skillMatchScore >= 80) {
        suggestions.push(
            "Your resume has a strong match against the recognized skills in this job description."
        );
    }

    return {
        matchScore: skillMatchScore,
        skillMatchScore,
        totalJobKeywords: jobSkills.length,
        matchedKeywords: matchedSkills,
        missingKeywords: missingSkills,
        resumeSkills,
        requiredSkills: jobSkills,
        matchedSkills,
        missingSkills,
        suggestions
    };
};

module.exports = { analyzeResume, extractSkills };
