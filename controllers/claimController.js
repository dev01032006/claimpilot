const Claim = require("../models/Claim");

// Create a claim
exports.createClaim = async (req, res) => {
  try {
    const claim = await Claim.create(req.body);

    res.status(201).json({
      success: true,
      message: "Claim created successfully",
      claim
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all claims
exports.getClaims = async (req, res) => {
  try {
    const claims = await Claim.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: claims.length,
      claims
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get claim by ID
exports.getClaimById = async (req, res) => {
  try {
    const claim = await Claim.findById(req.params.id);

    if (!claim) {
      return res.status(404).json({
        message: "Claim not found"
      });
    }

    res.json({ success: true, claim });
  } catch (error) {
    res.status(400).json({ message: "Invalid claim ID" });
  }
};

// Update claim status
exports.updateClaimStatus = async (req, res) => {
  try {
    const allowedStatuses = [
      "draft", "ready", "submitted", "resolved"
    ];

    if (!allowedStatuses.includes(req.body.status)) {
      return res.status(400).json({
        message: "Invalid claim status"
      });
    }

    const claim = await Claim.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!claim) {
      return res.status(404).json({
        message: "Claim not found"
      });
    }

    res.json({ success: true, claim });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Delete claim
exports.deleteClaim = async (req, res) => {
  try {
    const claim = await Claim.findByIdAndDelete(req.params.id);

    if (!claim) {
      return res.status(404).json({
        message: "Claim not found"
      });
    }

    res.json({
      success: true,
      message: "Claim deleted successfully"
    });
  } catch (error) {
    res.status(400).json({ message: "Invalid claim ID" });
  }
};