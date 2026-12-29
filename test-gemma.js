
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");


async function testGemma() {
  const { GoogleGenAI } = require("@google/genai");

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMMA_API_KEY
  });

  const delays = [2000, 5000, 10000];

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      console.log(`Gemma attempt ${attempt + 1}...`);

      const response = await ai.models.generateContent({
        model: process.env.GEMMA_MODEL,
        contents: "Reply: ClaimPilot connected successfully!"
      });

      console.log(response.text);
      console.log("Gemma connection successful!");
      return;

    } catch (error) {
      console.error(error.message);

      if (attempt === delays.length) {
        console.log("Gemma is still unavailable. Try again later.");
        return;
      }

      const delay = delays[attempt];
      console.log(`Retrying in ${delay / 1000} seconds...`);

      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}

testGemma();
