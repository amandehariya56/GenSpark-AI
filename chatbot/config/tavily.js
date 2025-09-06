import { config } from "dotenv";
import { tavily } from "@tavily/core";

config();

if (!process.env.TAVILY_API_KEY) {
  console.error("❌ Missing TAVILY_API_KEY in .env");
  process.exit(1);
}

export const tvly = tavily({
  apiKey: process.env.TAVILY_API_KEY
});
