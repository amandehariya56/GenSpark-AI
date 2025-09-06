import readline from "readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

export async function getUserInput() {
  const msg = await rl.question("you › ");
  return msg.trim();
}

export function showResponse(text) {
  console.log("\nAI ›", text, "\n");
}

export async function closeView() {
  await rl.close();
}
