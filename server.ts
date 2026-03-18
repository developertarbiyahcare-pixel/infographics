import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Placeholder for /api/generate since App.tsx calls it
  app.post("/api/generate", (req, res) => {
    // This is a placeholder. The actual logic might be in App.tsx calling Gemini directly,
    // but since it's fetching from /api/generate, we should handle it or proxy it.
    // However, the instructions say "Always call Gemini API from the frontend code".
    // If App.tsx is calling /api/generate, maybe it's a legacy or the user wants it.
    // Let's check App.tsx more closely to see what /api/generate is supposed to do.
    res.status(501).json({ error: "Not implemented on server. Gemini should be called from frontend." });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
