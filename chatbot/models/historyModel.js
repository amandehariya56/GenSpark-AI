// Simple in-memory conversation history
export const history = [];

export function addMessage(role, text) {
  history.push({ role, parts: [{ text }] });
}

export function clearHistory() {
  history.length = 0;
}
