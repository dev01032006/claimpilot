
const pdf = require("pdf-parse");

const extractText = async (buffer) => {
  if (!buffer || buffer.length === 0) {
    throw new Error("Uploaded PDF is empty.");
  }

  // Check whether the file has a PDF header
  const header = buffer.subarray(0, 5).toString();

  if (header !== "%PDF-") {
    throw new Error("Invalid file. Please upload a genuine PDF.");
  }

  try {
    const result = await pdf(buffer);

    if (!result.text || !result.text.trim()) {
      throw new Error("PDF contains no extractable text. OCR may be required.");
    }

    return result.text;
  } catch (error) {
    throw new Error(`PDF extraction failed: ${error.message}`);
  }
};

module.exports = extractText;
