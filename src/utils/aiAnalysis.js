import axios from "axios";

const HF_API_URL =
  "https://api-inference.huggingface.co/models/distilbert-base-uncased-finetuned-sst-2-english";
const HF_API_KEY = ""; // Optional: get one free from huggingface.co/settings/tokens

export async function analyzeText(text) {
  try {
    // Tone detection
    const toneResponse = await axios.post(
      HF_API_URL,
      { inputs: text },
      HF_API_KEY ? { headers: { Authorization: `Bearer ${HF_API_KEY}` } } : {}
    );

    const tone =
      toneResponse?.data?.[0]?.[0]?.label?.toLowerCase() || "neutral";

    // Simple summary (mock)
    const summary =
      text.split(" ").length > 20
        ? text.split(" ").slice(0, 20).join(" ") + "..."
        : text;

    return { summary, tone };
  } catch (err) {
    console.error("AI analysis failed:", err);
    return { summary: "Error generating summary", tone: "neutral" };
  }
}
