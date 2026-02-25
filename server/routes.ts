import type { Server } from "http";
import type { Express } from "express";
import { streamChatResponse, generateSectionSummary } from "./ai-service";

export async function registerRoutes(server: Server, app: Express) {
  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "chrisbot-scoping" });
  });

  // Session management
  app.get("/api/sessions", async (req, res) => {
    try {
      const ownerToken = req.headers["x-owner-token"] as string;
      if (!ownerToken) {
        return res.json([]);
      }
      // TODO: query database when connected
      res.json([]);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.post("/api/sessions", async (req, res) => {
    try {
      const ownerToken = req.headers["x-owner-token"] as string;
      const { projectName } = req.body;

      const session = {
        id: `session_${Date.now()}`,
        ownerToken,
        projectName: projectName || "Chris Bot Scoping",
        clientName: "Compass Datacenters",
        status: "active",
        currentSection: 0,
        completedSections: [],
        sectionProgress: {},
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      res.status(201).json(session);
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  app.get("/api/sessions/:id", async (req, res) => {
    try {
      res.json({
        id: req.params.id,
        projectName: "Chris Bot Scoping",
        clientName: "Compass Datacenters",
        status: "active",
        currentSection: 0,
        completedSections: [],
        sectionProgress: {},
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // Question responses
  app.post("/api/sessions/:id/responses", async (req, res) => {
    try {
      const { section, questionId, value } = req.body;
      // TODO: save to database when connected
      res.json({ success: true, section, questionId, value });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });

  // AI chat - streaming
  app.post("/api/sessions/:id/chat/:section", async (req, res) => {
    try {
      const { section } = req.params;
      const { message, history, answers } = req.body;

      // Build message history for Claude
      const chatHistory = [
        ...(history || []).map((m: any) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ];

      // If the last message in history isn't the current one, add it
      if (
        !chatHistory.length ||
        chatHistory[chatHistory.length - 1].content !== message
      ) {
        chatHistory.push({ role: "user" as const, content: message });
      }

      // Try streaming first
      try {
        res.setHeader("Content-Type", "text/event-stream");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("Connection", "keep-alive");

        await streamChatResponse(
          section,
          chatHistory,
          answers || {},
          (text) => {
            res.write(`data: ${JSON.stringify({ text })}\n\n`);
          }
        );

        res.write("data: [DONE]\n\n");
        res.end();
      } catch (aiError: any) {
        // If streaming fails (no API key, etc), fall back to non-streaming placeholder
        if (!res.headersSent) {
          res.json({
            role: "assistant",
            content: aiError.message?.includes("API key")
              ? "The AI assistant needs an Anthropic API key to be configured. Set ANTHROPIC_API_KEY in your environment."
              : `I understand you're asking about the ${section} section. Let me help once the AI service is fully configured.`,
          });
        } else {
          res.write(
            `data: ${JSON.stringify({
              text: "\n\n[Connection interrupted. Please try again.]",
            })}\n\n`
          );
          res.write("data: [DONE]\n\n");
          res.end();
        }
      }
    } catch (error: any) {
      if (!res.headersSent) {
        res.status(500).json({ message: error.message });
      }
    }
  });

  // Section summary
  app.post("/api/sessions/:id/summary/:section", async (req, res) => {
    try {
      const { section } = req.params;
      const { answers } = req.body;

      const summary = await generateSectionSummary(section, answers || {});
      res.json({ summary });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  });
}
