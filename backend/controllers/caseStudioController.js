import { runAI } from "./aiController.js";

exports.analyzeComplaint = async (req, res) => {
  try {
    const { title, description } = req.body;

    // 1️⃣ Validate input (unchanged)
    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required"
      });
    }

    // 2️⃣ AI INSTRUCTIONS (THIS CONTROLS THE AI)
    const instructions = `
You are an AI legal assistant for an Indian legal-tech platform.

Follow these rules strictly:
1. Identify applicable Indian laws and acts.
2. Classify the case type and jurisdiction.
3. Suggest clear next legal steps.
4. Keep the explanation simple and structured.

Complaint Title:
${title}

Complaint Description:
${description}
`;

    // 3️⃣ Call AI (REAL)
    const aiResponse = await runAI(instructions);

    // 4️⃣ Send AI response
    res.status(200).json({
      success: true,
      message: "AI analysis completed",
      data: aiResponse
    });

  } catch (error) {
    console.error("Case study AI error:", error);

    res.status(500).json({
      success: false,
      message: "Error analyzing complaint",
      error: error.message
    });
  }
};
