
const mongoose = require("mongoose");

const claimSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      default: "Unknown"
    },

    brand: {
      type: String,
      default: "Unknown"
    },

    purchaseDate: {
      type: Date
    },

    purchasePrice: {
      type: Number
    },

    issueDescription: {
      type: String,
      required: true
    },

    issueCategory: {
      type: String,
      default: "General"
    },

    coverageAssessment: {
      type: String,
      enum: [
        "likely_covered",
        "likely_not_covered",
        "uncertain"
      ],
      default: "uncertain"
    },

    reasoning: {
      type: String,
      default: ""
    },

    applicableClauses: {
      type: [String],
      default: []
    },

    missingEvidence: {
      type: [String],
      default: []
    },

    recommendedActions: {
      type: [String],
      default: []
    },

    claimDraft: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: [
        "draft",
        "ready",
        "submitted",
        "resolved"
      ],
      default: "draft"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Claim", claimSchema);
