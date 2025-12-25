import "dotenv/config";
import { HfInference } from "@huggingface/inference";

const hf = new HfInference(process.env.HF_API_KEY);

const FALLBACK_COPY = [
  "Get started in seconds",
  "Sign up for free",
  "Build faster with us",
  "Create your account today"
];

/**
 * Generate UI copy suggestions
 * @param {string} prompt
 * @returns {Promise<string>}
 */
export async function generateCopy(prompt) {
  try {
    const res = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-0.5B-Instruct",
      messages: [
        {
          role: "system",
          content: "You generate short, clear UI copy suggestions."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 40,
      temperature: 0.7
    });

    return res.choices[0].message.content.trim();
  } catch (err) {
    console.warn("HF inference failed, using fallback:", err.message);

    return FALLBACK_COPY[Math.floor(Math.random() * FALLBACK_COPY.length)];
  }
}
