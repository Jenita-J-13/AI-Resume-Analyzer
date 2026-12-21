
const { PDFParse } = require("pdf-parse");
const mammoth = require("mammoth");

// Extract text from PDF and DOCX resumes
const extractResumeText = async (file) => {
    if (!file) {
        throw new Error("No resume file provided.");
    }

    // Extract text from PDF
    if (file.mimetype === "application/pdf") {
        const parser = new PDFParse({
            data: file.buffer
        });

        try {
            const result = await parser.getText();
            return result.text || "";
        } finally {
            await parser.destroy();
        }
    }

    // Extract text from DOCX
    if (
        file.mimetype ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
        const result = await mammoth.extractRawText({
            buffer: file.buffer
        });

        return result.value || "";
    }

    throw new Error("Unsupported resume format.");
};

module.exports = { extractResumeText };
