import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Health check API route
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Download project ZIP endpoint
  app.get(["/api/download-zip", "/download-project-zip", "/download-zip"], (req, res) => {
    const zipPath = path.join(process.cwd(), "public", "ember-and-oak-cafe-project.zip");
    if (fs.existsSync(zipPath)) {
      res.download(zipPath, "ember-and-oak-cafe-project.zip");
    } else {
      res.status(404).send("Project ZIP archive not found.");
    }
  });

  // Vite middleware for development & static serving for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`⚡ Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
