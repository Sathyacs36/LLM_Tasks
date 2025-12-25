import express from "express";

const app = express();
const PORT = 3000;

function generatePageCopy(section) {
  switch (section) {
    case "hero":
      return {
        headline: "Build better UI copy, instantly",
        subtext: "Generate buttons, messages, and errors in seconds",
        cta: "Get started",
      };
    case "features":
      return {
        title: "Why use this?",
        points: [
          "Consistent UX copy",
          "Fast and simple",
          "Built for frontend developers",
        ],
      };
    case "footer":
      return {
        text: "Built for developers who care about UX",
      };
    default:
      return { text: "Unknown section" };
  }
}

app.get("/api/generate-copy", (req, res) => {
  const section = req.query.section;

  if (!section) {
    return res.status(400).json({ error: "Missing section query parameter" });
  }

  const copy = generatePageCopy(section.toLowerCase());
  res.json(copy);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
