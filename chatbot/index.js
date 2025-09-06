import { processMessage } from "./controllers/chatController.js";
import { getUserInput, showResponse, closeView } from "./views/cliView.js";
import { clearHistory } from "./models/historyModel.js";

console.log("🤖 Gemini CLI Chatbot (MVC). Commands: /exit, /reset");

while (true) {
  const userInput = await getUserInput();

  if (userInput === "/exit") {
    await closeView();
    console.log("👋 Bye!");
    process.exit(0);
  }

  if (userInput === "/reset") {
    clearHistory();
    console.log("↺ history cleared");
    continue;
  }

  const reply = await processMessage(userInput);
  showResponse(reply);
}
