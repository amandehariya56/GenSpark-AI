import { config } from "dotenv";
import { GoogleGenAI } from "@google/genai";

config();

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ Missing GEMINI_API_KEY in .env");
  process.exit(1);
}

export const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});
