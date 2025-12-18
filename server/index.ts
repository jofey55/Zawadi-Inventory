import express from "express";
import registerRoutes from "./routes";
import { serveStatic } from "./static";
import { createServer } from "http";
import { initDb } from "./db";

const app = express();
const httpServer = createServer(app);

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

app.use(
  express.json({
    verify: (req, _res, buf) => {
      req.rawBody = buf;
    },
  }),
);

app.use(express.urlencoded({ extended: false }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, app: "zawadi-inventory" });
});

/* 🔑 THIS WAS THE BUG FIX */
registerRoutes(app);

serveStatic(app);

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, "0.0.0.0", () => {
  console.log(`zawadi-inventory backend running on port ${PORT}`);
});

/* DB init MUST be last and non-fatal */
(async () => {
  try {
    await initDb();
  } catch (err) {
    console.error("Database init failed, server still running", err);
  }
})();

