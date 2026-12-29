
require("dotenv").config();

const {
  analyzeWarranty
} = require("./services/gemmaService");

async function testAnalysis() {
  try {
    console.log("Starting ClaimPilot AI analysis...");

    const result = await analyzeWarranty({
      invoiceText: `
        Product: Laptop
        Brand: ExampleTech
        Purchase Date: 10 January 2026
      `,

      warrantyText: `
        The product has a 12-month limited warranty.
        Manufacturing defects may be covered.
        Accidental damage is excluded.
      `,

      issueDescription:
        "The laptop stopped charging after normal use.",

      images: []
    });

    console.log("\nClaimPilot Analysis Result:");
    console.log(JSON.stringify(result, null, 2));

  } catch (error) {
    console.error("Analysis failed:", error.message);
  }
}

testAnalysis();
