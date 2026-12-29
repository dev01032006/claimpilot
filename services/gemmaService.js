const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMMA_API_KEY
});

const extractJsonObject = (text) => {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/, "");

  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");

  if (start === -1 || end === -1 || end < start) {
    throw new Error("AI response did not contain a valid JSON object");
  }

  return cleaned.slice(start, end + 1);
};

const analyzeWarranty = async ({
  invoiceText,
  warrantyText,
  issueDescription,
  images = []
}) => {
  const prompt = `
You are ClaimPilot, an AI warranty analysis assistant.

Analyze the supplied documents and customer complaint.

INVOICE:
${invoiceText || "Not provided"}

WARRANTY DOCUMENT:
${warrantyText || "Not provided"}

CUSTOMER ISSUE:
${issueDescription}

Analyze:
1. Product name and brand.
2. Purchase date (YYYY-MM-DD if found, otherwise null) and purchase price (number only if found, otherwise null).
3. Warranty duration and relevant conditions.
4. Whether the issue appears covered.
5. Applicable warranty clauses.
6. Missing evidence.
7. Recommended next actions.
8. A professional warranty claim draft.

IMPORTANT:
- Use only supplied evidence.
- Never invent warranty clauses.
- Clearly distinguish facts from assumptions.
- If information is insufficient, return "uncertain".
- Never guarantee claim approval.

Return ONLY valid JSON:
{
  "productName": "string",
  "brand": "string",
  "purchaseDate": "YYYY-MM-DD or null",
  "purchasePrice": null,
  "issueCategory": "string",
  "coverageAssessment": "likely_covered | likely_not_covered | uncertain",
  "reasoning": "string",
  "applicableClauses": [],
  "missingEvidence": [],
  "recommendedActions": [],
  "claimDraft": ""
}
`;

  const parts = [{ text: prompt }];

  for (const image of images) {
    parts.push({
      inlineData: {
        mimeType: image.mimetype,
        data: image.buffer.toString("base64")
      }
    });
  }

  const delays = [2000, 5000, 10000];

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: process.env.GEMMA_MODEL,
        contents: [{ role: "user", parts }]
      });

      const jsonString = extractJsonObject(response.text || "");
      const result = JSON.parse(jsonString);

      const validAssessments = [
        "likely_covered",
        "likely_not_covered",
        "uncertain"
      ];

      if (!validAssessments.includes(result.coverageAssessment)) {
        result.coverageAssessment = "uncertain";
      }

      if (!Array.isArray(result.applicableClauses)) {
        result.applicableClauses = [];
      }
      if (!Array.isArray(result.missingEvidence)) {
        result.missingEvidence = [];
      }
      if (!Array.isArray(result.recommendedActions)) {
        result.recommendedActions = [];
      }

      return result;
    } catch (error) {
      const isTemporary =
        error.status === 503 ||
        error.status === 429 ||
        error.status >= 500;

      if (!isTemporary || attempt === delays.length) {
        throw error;
      }

      console.log(`Gemma temporarily unavailable. Retry ${attempt + 1}/${delays.length}`);

      await new Promise((resolve) => setTimeout(resolve, delays[attempt]));
    }
  }
};

module.exports = { analyzeWarranty };