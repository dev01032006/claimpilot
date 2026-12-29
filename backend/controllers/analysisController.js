const Claim = require("../models/Claim");
const extractText = require("../utils/extractText");
const { analyzeWarranty } = require("../services/gemmaService");

exports.analyzeClaim = async (req, res) => {
  try {
    const { issueDescription } = req.body;

    if (!issueDescription || !issueDescription.trim()) {
      return res.status(400).json({
        success: false,
        message: "Issue description is required"
      });
    }

    const invoice = req.files?.invoice?.[0];
    const warranty = req.files?.warranty?.[0];
    const images = req.files?.productImages || [];

    if (!invoice || !warranty) {
      return res.status(400).json({
        success: false,
        message: "Invoice and warranty documents are required"
      });
    }

    const invoiceText = await extractText(invoice.buffer);
    const warrantyText = await extractText(warranty.buffer);

    if (!invoiceText.trim() || !warrantyText.trim()) {
      return res.status(400).json({
        success: false,
        message: "PDF text is empty. Scanned PDFs need OCR."
      });
    }

    const result = await analyzeWarranty({
      invoiceText,
      warrantyText,
      issueDescription: issueDescription.trim(),
      images
    });

    const parsedDate =
      result.purchaseDate &&
      result.purchaseDate !== "null" &&
      !isNaN(Date.parse(result.purchaseDate))
        ? new Date(result.purchaseDate)
        : undefined;

    const parsedPrice =
      typeof result.purchasePrice === "number" && !isNaN(result.purchasePrice)
        ? result.purchasePrice
        : undefined;

    const claim = await Claim.create({
      productName: result.productName || "Unknown",
      brand: result.brand || "Unknown",
      purchaseDate: parsedDate,
      purchasePrice: parsedPrice,
      issueDescription: issueDescription.trim(),
      issueCategory: result.issueCategory || "General",
      coverageAssessment: result.coverageAssessment || "uncertain",
      reasoning: result.reasoning || "",
      applicableClauses: result.applicableClauses || [],
      missingEvidence: result.missingEvidence || [],
      recommendedActions: result.recommendedActions || [],
      claimDraft: result.claimDraft || "",
      status: "draft"
    });

    res.status(201).json({
      success: true,
      message: "Warranty analysis completed",
      claim
    });
  } catch (error) {
    console.error("Analysis failed:", error);

    res.status(500).json({
      success: false,
      message: "Warranty analysis failed",
      error: error.message
    });
  }
};