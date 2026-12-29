const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const { analyzeClaim } = require("../controllers/analysisController");

router.post(
  "/analyze",
  upload.fields([
    { name: "invoice", maxCount: 1 },
    { name: "warranty", maxCount: 1 },
    { name: "productImages", maxCount: 3 }
  ]),
  analyzeClaim
);

module.exports = router;