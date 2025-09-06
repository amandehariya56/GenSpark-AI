import { ai } from "../config/gemini.js";
import { history, addMessage } from "../models/historyModel.js";
import { tools } from "../services/toolService.js";
import { Type, FunctionCallingConfigMode } from "@google/genai";

const searchWebTool = {
  name: "search_web",
  description: "Search the web for real-time info",
  parameters: {
    type: Type.OBJECT,
    properties: {
      query: { type: Type.STRING },
      maxResults: { type: Type.NUMBER, default: 4 }
    },
    required: ["query"]
  }
};

const genConfig = {
  tools: [{ functionDeclarations: [searchWebTool] }],
  toolConfig: {
    functionCallingConfig: { mode: FunctionCallingConfigMode.AUTO }
  },
  systemInstruction: `
  You are a helpful assistant. 
  Use 'search_web' tool for current or real-time info. 
  Keep answers short in Hinglish when user does Hinglish.
  `
};

export async function processMessage(userInput) {
  addMessage("user", userInput);

  let responded = false;
  while (!responded) {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: history,
      config: genConfig
    });

    if (response.functionCalls?.length > 0) {
      for (const fc of response.functionCalls) {
        if (tools[fc.name]) {
          const result = await tools[fc.name](fc.args);
          addMessage("user", `Tool [${fc.name}] result:\n${JSON.stringify(result, null, 2)}`);
        }
      }
      continue; // call AI again with tool response
    }

    const text = response.text || "⚠️ No response";
    addMessage("model", text);
    responded = true;
    return text;
  }
}
