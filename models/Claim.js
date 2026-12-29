const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema({
  productName: String,
  brand: String,
  purchaseDate: Date,
  purchasePrice: Number,

  issueDescription: {
    type: String,
    required: true
  },

  issueCategory: String,

  coverageAssessment: {
    type: String,
    enum: ["likely_covered", "likely_not_covered", "uncertain"],
    default: "uncertain"
  },

  reasoning: String,
  applicableClauses: [String],
  missingEvidence: [String],
  recommendedActions: [String],
  claimDraft: String,

  status: {
    type: String,
    enum: ["draft", "ready", "submitted", "resolved"],
    default: "draft"
  }
}, { timestamps: true });

module.exports = mongoose.model("Claim", claimSchema);