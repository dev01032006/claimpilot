require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const claimRoutes = require("./routes/claimRoutes");
const analysisRoutes = require("./routes/analysisRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to ClaimPilot API",
    status: "Running"
  });
});

app.use("/api/claims", claimRoutes);
app.use("/api/analysis", analysisRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.status || 400).json({
    success: false,
    message: err.message || "Something went wrong"
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`ClaimPilot server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();