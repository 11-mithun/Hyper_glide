import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { agentController } from "./agents/agentController";
import { simulationEngine } from "./simulation/simulationEngine";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // Initialize WebSocket server on /ws path
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  // Track connected clients
  const clients = new Set<WebSocket>();

  wss.on("connection", (ws: WebSocket) => {
    console.log("[WS] Client connected");
    clients.add(ws);

    // Send initial state
    const initialState = storage.getSimulationState();
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: "simulation_diff",
        data: initialState,
        timestamp: Date.now(),
      }));
    }

    ws.on("message", async (data) => {
      try {
        const message = JSON.parse(data.toString());

        if (message.type === "agent_request") {
          // Handle agent query
          const response = await agentController.processRequest(
            message.data.agent,
            message.data.query,
            message.data.context
          );

          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({
              type: "agent_response",
              data: {
                ...response,
                requestID: message.data.requestID,
              },
              timestamp: Date.now(),
            }));
          }
        }
      } catch (error) {
        console.error("[WS] Error processing message:", error);
      }
    });

    ws.on("close", () => {
      console.log("[WS] Client disconnected");
      clients.delete(ws);
    });

    ws.on("error", (error) => {
      console.error("[WS] WebSocket error:", error);
      clients.delete(ws);
    });
  });

  // Broadcast simulation updates to all connected clients
  simulationEngine.on("update", (diff) => {
    clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({
          type: "simulation_diff",
          data: diff,
          timestamp: Date.now(),
        }));
      }
    });
  });

  // API Routes
  app.get("/api/simulation/state", (req, res) => {
    res.json(storage.getSimulationState());
  });

  app.get("/api/agents/status", (req, res) => {
    res.json(storage.getAgentStatuses());
  });

  app.post("/api/agents/query", async (req, res) => {
    try {
      const { agent, query, context } = req.body;
      const response = await agentController.processRequest(agent, query, context);
      res.json(response);
    } catch (error) {
      res.status(500).json({ error: "Agent query failed" });
    }
  });

  app.get("/api/assets/:id", (req, res) => {
    const asset = storage.getAsset(req.params.id);
    if (asset) {
      res.json(asset);
    } else {
      res.status(404).json({ error: "Asset not found" });
    }
  });

  // Start simulation engine
  simulationEngine.start();

  return httpServer;
}
