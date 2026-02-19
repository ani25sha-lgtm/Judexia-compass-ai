import { runAI } from "./aiController.js";  // at the very top of the file

exports.askMentor = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        success: false,
        message: 'Question is required'
      });
    }

    // AI prompt / instructions
    const instructions = `
    You are an AI Legal Mentor for Indian law.
    
    Rules:
    1. Answer only within Indian law.
    2. Do NOT provide illegal or unethical advice.
    3. Always be educational and safe.
    4. Use simple language anyone can understand.
    5. If the question is unsafe or illegal, politely refuse.
    
    User Question:
    ${question}
    `;
    
    const aiResponse = await runAI(instructions);
    

    res.status(200).json({
      success: true,
      data: dummyAnswer
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error processing question',
      error: error.message
    });
  }
};
