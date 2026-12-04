export const MAX_MESSAGES = 40;
export const MAX_CHARS = 4000;

// Checks the chat history sent by the browser: user/assistant turns that
// alternate, start and end with the user, and stay within size limits.
export function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) return false;
  return messages.every((m, i) => {
    const expected = i % 2 === 0 ? "user" : "assistant";
    return (
      m &&
      m.role === expected &&
      typeof m.content === "string" &&
      m.content.trim().length > 0 &&
      m.content.length <= MAX_CHARS
    );
  }) && messages.length % 2 === 1;
}
