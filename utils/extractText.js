const pdf = require("pdf-parse");

const extractText = async (buffer) => {
  const result = await pdf(buffer);
  return result.text;
};

module.exports = extractText;