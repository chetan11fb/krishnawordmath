import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function solveMath(input: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Solve the following mathematical expression or word problem. Return ONLY the final numerical result or a very concise answer if it's a simple calculation. If it's invalid, explain why briefly.
      
      Input: "${input}"`,
      config: {
        systemInstruction: "You are a precise mathematical calculator. You convert word-based math into numerical expressions and solve them. You handle BODMAS, square roots, percentages, and powers. You return only the result.",
        temperature: 0.1,
      },
    });

    return response.text?.trim() || "Could not solve.";
  } catch (error) {
    console.error("Error solving math:", error);
    return "Error: Unable to process request.";
  }
}
