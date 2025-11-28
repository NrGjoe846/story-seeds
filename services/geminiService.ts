import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface StorySeedResponse {
  success: boolean;
  content: string;
}

export const generateStorySeed = async (topic: string, childAge: string): Promise<StorySeedResponse> => {
  try {
    const prompt = `
      You are a creative writing assistant for children named "Story Genie".
      A child (age ${childAge}) wants to write a story about: "${topic}".
      
      Please provide 3 creative "Story Seeds" (short, fun plot starters) for them.
      Keep the language simple, encouraging, and appropriate for a ${childAge} year old.
      Format the output as a simple HTML list with <li> tags, wrapped in a <ul>. Do not include markdown backticks.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    if (!response.text) {
        throw new Error("No text returned");
    }

    return {
        success: true,
        content: response.text
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
        success: false,
        content: "Oops! The Story Genie is having trouble connecting to the magic cloud. Please check your connection and try again."
    };
  }
};