import { GoogleGenAI } from "@google/genai";
import { storyPrompt } from "./prompts";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_MODEL = "gemini-2.5-flash";
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

export const generateStory = async (context: string) => {
  const contents = storyPrompt(context);
  console.log(contents,"contents herdai xu");
    const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents,
      });
      console.log(response.text);
      return response.text;
};
