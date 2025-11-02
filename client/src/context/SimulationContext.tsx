import { createContext, useContext, useState, useEffect, useRef, ReactNode } from "react";
import type { SimulationState, WSMessage, AgentResponse, AgentType } from "@shared/schema";

interface SimulationContextType {
  simulationState: Partial<SimulationState> | null;
  isConnected: boolean;
  activeModule: ModuleType;
  setActiveModule: (module: ModuleType) => void;
  selectedAssetID: string | null;
  setSelectedAssetID: (id: string | null) => void;
  agentResponses: Map<string, AgentResponse>;
  sendAgentRequest: (agent: AgentType, query: string, context?: Record<string, any>) => Promise<void>;
}

export type ModuleType = 
  | "COMMAND_HQ"
  | "STAR"
  | "OPS"
  | "LOGI"
  | "ARES"
  | "GARUDA"
  | "CERBERUS"
  | "AEGIS"
  | "TRIDENT"
  | "SKYNET"
  | "FINANCE";

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [simulationState, setSimulationState] = useState<Partial<SimulationState> | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [activeModule, setActiveModule] = useState<ModuleType>("COMMAND_HQ");
  const [selectedAssetID, setSelectedAssetID] = useState<string | null>(null);
  const [agentResponses, setAgentResponses] = useState<Map<string, AgentResponse>>(new Map());
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    // Connect to WebSocket for real-time simulation updates
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("[WS] Connected to simulation server");
      setIsConnected(true);
    };

    ws.onmessage = (event) => {
      try {
        const message: WSMessage = JSON.parse(event.data);
        
        switch (message.type) {
          case "simulation_diff":
            // Merge diff into current state
            setSimulationState(prev => {
              if (!prev) return message.data as Partial<SimulationState>;
              
              return {
                ...prev,
                ...message.data,
                // Merge arrays intelligently (replace matching IDs, append new)
                dynamicAssets: message.data.updatedAssets 
                  ? mergeAssets(prev.dynamicAssets || [], message.data.updatedAssets)
                  : prev.dynamicAssets,
                activeThreats: message.data.newThreats
                  ? [...(prev.activeThreats || []), ...message.data.newThreats]
                  : prev.activeThreats,
                recentTransactions: message.data.newTransactions
                  ? [...message.data.newTransactions, ...(prev.recentTransactions || [])].slice(0, 100)
                  : prev.recentTransactions,
                budget: message.data.budgetUpdate || prev.budget,
                agentStatuses: message.data.agentStatusUpdate || prev.agentStatuses,
              };
            });
            break;

          case "agent_response":
            setAgentResponses(prev => {
              const newMap = new Map(prev);
              newMap.set(message.data.requestID, message.data);
              return newMap;
            });
            break;

          case "mission_update":
            setSimulationState(prev => {
              if (!prev) return prev;
              const updatedMissions = prev.activeMissions?.map(m =>
                m.missionID === message.data.missionID ? message.data : m
              ) || [];
              return { ...prev, activeMissions: updatedMissions };
            });
            break;

          case "alert":
            console.log(`[ALERT ${message.data.level}] ${message.data.message}`);
            break;
        }
      } catch (error) {
        console.error("[WS] Error parsing message:", error);
      }
    };

    ws.onerror = (error) => {
      console.error("[WS] Error:", error);
      setIsConnected(false);
    };

    ws.onclose = () => {
      console.log("[WS] Disconnected from simulation server");
      setIsConnected(false);
      
      // Attempt reconnection after 3 seconds
      setTimeout(() => {
        console.log("[WS] Attempting reconnection...");
        // Trigger re-render to reconnect
      }, 3000);
    };

    return () => {
      ws.close();
    };
  }, []);

  const sendAgentRequest = async (agent: AgentType, query: string, context?: Record<string, any>) => {
    const requestID = crypto.randomUUID();
    
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({
        type: "agent_request",
        data: {
          requestID,
          agent,
          query,
          context,
        },
        timestamp: Date.now(),
      }));
    } else {
      console.error("[WS] Cannot send agent request - not connected");
    }
  };

  return (
    <SimulationContext.Provider
      value={{
        simulationState,
        isConnected,
        activeModule,
        setActiveModule,
        selectedAssetID,
        setSelectedAssetID,
        agentResponses,
        sendAgentRequest,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error("useSimulation must be used within SimulationProvider");
  }
  return context;
}

// Helper function to merge asset updates
function mergeAssets(existing: any[], updates: any[]) {
  const assetMap = new Map(existing.map(a => [a.assetID, a]));
  updates.forEach(update => {
    assetMap.set(update.assetID, update);
  });
  return Array.from(assetMap.values());
}
