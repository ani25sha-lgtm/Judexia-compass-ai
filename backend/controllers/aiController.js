import fetch from "node-fetch";

// This URL decides which AI model is used
const MODEL_URL =
  "https://api-inference.huggingface.co/models/tiiuae/falcon-7b-instruct";

/**
 * This function sends text to the AI and gets a response
 */
export const runAI = async (prompt) => {
  try {
    const response = await fetch(MODEL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        inputs: prompt
      })
    });

    const result = await response.json();
    return result;

  } catch (error) {
    console.error("AI Error:", error);
    throw new Error("AI request failed");
  }
};
