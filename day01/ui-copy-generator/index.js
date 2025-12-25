import { generateCopy } from "./generateCopy.js";

(async () => {
  const copy = await generateCopy(
    "Generate a short CTA button text for a signup page:"
  );
  console.log("Generated UI Copy:\n", copy);
})();
