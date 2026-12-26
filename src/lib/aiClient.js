// The assistant's AI connection.
//
// Simple requests are handled by the built-in commands in viewModel.js and need
// no AI. Open questions go to a language model through a function you provide:
//
//   window.portfolioAI = async (prompt, { tools, onText }) => ({ text })
//
// With no function set, the assistant uses the built-in commands only. Call the
// model from a server so the API key never reaches the browser.
export async function getAiClient() {
  return globalThis.portfolioAI ?? null;
}
