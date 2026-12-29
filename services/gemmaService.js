
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMMA_API_KEY
});

const MODEL = process.env.GEMMA_MODEL;

async function analyzeWarranty({
  invoiceText,
  warrantyText,
  issueDescription,
  images
}) {
  const prompt = `
You are ClaimPilot, a warranty claim analysis assistant.

Analyze the supplied invoice, warranty policy, product images,
and user's issue description.

Do not invent information.
Do not guarantee warranty approval.
Distinguish confirmed facts from uncertain information.

Return ONLY valid JSON with these fields:
{
  "productName": "",
  "brand": "",
  "issueCategory": "",
  "coverageAssessment": "likely_covered | likely_not_covered | uncertain",
  "reasoning": "",
  "applicableClauses": [],
  "missingEvidence": [],
  "recommendedActions": [],
  "claimDraft": ""
}

INVOICE:
${invoiceText || "Not provided"}

WARRANTY POLICY:
${warrantyText || "Not provided"}

USER ISSUE:
${issueDescription}
`;

  const parts = [{ text: prompt }];

  for (const image of images || []) {
    parts.push({
      inlineData: {
        mimeType: image.mimetype,
        data: image.buffer.toString("base64")
      }
    });
  }

  const response = await ai.models.generateContent({
    model: MODEL,
    contents: [{ role: "user", parts }]
  });

  const output = response.text
    .replace(/^```json\s*/i, "")
    .replace(/```$/, "")
    .trim();

  return JSON.parse(output);
}

module.exports = { analyzeWarranty };
