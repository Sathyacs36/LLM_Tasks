import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:"AIzaSyBLN2M10zifp5Zl-GRJgi69UP3XOLpLXXg"});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "Explain how AI works in 300 words",
  });
  console.log(response.text);
}

main();