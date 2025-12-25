import { generateCopy } from "./generateCopy.js";

async function run() {
  const button = await generateCopy("Button", "Save action");
  console.log("Button:", button);

  const emptyState = await generateCopy("Empty state", "No notifications");
  console.log("Empty State:", emptyState);

  const formError = await generateCopy("Form error", "Invalid email");
  console.log("Form Error:", formError);
}

run();
