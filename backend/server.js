const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// In-memory history array
const workflowHistory = [];

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Run Workflow API
app.post("/run-workflow", async (req, res) => {
  const { prompt, action } = req.body;

  try {
    const ai_response = `AI says: ${prompt}`;

    let api_response = "";
    if (action === "weather") {
      api_response = "Sunny in Delhi, 32°C";
    } else if (action === "github") {
      api_response = "Top repo: facebook/react";
    } else if (action === "news") {
      api_response = "Headline: India wins cricket match!";
    } else {
      api_response = "Unknown action";
    }

    const final_result = `${ai_response} | ${api_response}`;

    const workflowRun = {
      id: workflowHistory.length + 1,
      prompt,
      action,
      ai_response,
      api_response,
      final_result,
      created_at: new Date().toISOString(),
    };

    // Store in history
    workflowHistory.push(workflowRun);

    res.json(workflowRun);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Endpoint to get last 10 workflow runs
app.get("/history", (req, res) => {
  const last10 = workflowHistory.slice(-10).reverse();
  res.json(last10);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});



