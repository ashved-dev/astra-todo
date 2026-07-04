import cors from "cors";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (_request, response) => {
    response.status(200).json({
      status: "ok",
      service: "todoist2"
    });
  });

  const clientDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../client");
  app.use(express.static(clientDir));

  app.get("*", (_request, response) => {
    response.sendFile(path.join(clientDir, "index.html"));
  });

  return app;
}
