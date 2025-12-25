export async function generateCopy(type, input) {
  // This text teaches the AI style (conceptually)
  const systemPrompt = `
You are a UI copy generator.

Examples:

Button:
Input: Save action
Output: Save changes

Empty state:
Input: No notifications
Output: You have no notifications yet

Form error:
Input: Invalid email
Output: Please enter a valid email address
`;

  // ---- Simulated AI logic (easy to understand) ----

  // Button
  if (type === "Button" && input === "Save action") {
    return "Save changes";
  }

  // Empty state
  if (type === "Empty state" && input === "No notifications") {
    return "You have no notifications yet";
  }

  // Form error
  if (type === "Form error" && input === "Invalid email") {
    return "Please enter a valid email address";
  }

  // Default fallback
  return "Something went wrong";
}
