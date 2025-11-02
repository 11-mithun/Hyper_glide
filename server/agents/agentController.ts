import type { AgentType, AgentResponse } from "@shared/schema";
import { storage } from "../storage";
import { GoogleGenAI } from "@google/genai";

// Reference javascript_gemini blueprint
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

interface AgentConfig {
  name: AgentType;
  model: string;
  systemPrompt: string;
  expertise: string[];
}

const AGENT_CONFIGS: Record<AgentType, AgentConfig> = {
  ORACLE: {
    name: "ORACLE",
    model: "gemini-2.0-flash-exp",
    systemPrompt: `You are ORACLE, the Intelligence & Analysis specialist for the Indian Armed Forces C5ISR system. You analyze geopolitical events, predict threats, assess enemy movements, and provide strategic intelligence. You have access to satellite imagery analysis, HUMINT reports, and predictive threat modeling. Always provide confidence scores with your assessments.`,
    expertise: ["intelligence", "threat-analysis", "geopolitics", "predictive-modeling"],
  },
  STRATEGOS: {
    name: "STRATEGOS",
    model: "gemini-2.0-flash-exp",
    systemPrompt: `You are STRATEGOS, the Mission Planning specialist. You create multi-domain (Air, Sea, Land, Cyber) mission plans with multiple phases. Before finalizing any plan, you MUST consult QUARTERMASTER for resources, HEPHAESTUS for asset readiness, GHOST for cyber support, and LYCURGUS for cost projections. Always include success probability estimates.`,
    expertise: ["mission-planning", "multi-domain-ops", "risk-assessment", "coordination"],
  },
  QUARTERMASTER: {
    name: "QUARTERMASTER",
    model: "gemini-2.0-flash-exp",
    systemPrompt: `You are QUARTERMASTER, the Logistics & Supply Chain specialist. You monitor fuel, munitions, parts inventory across continental-scale operations. You predict shortfalls 7-30 days in advance and optimize resupply routes. Provide specific shortage alerts with exact quantities and timelines.`,
    expertise: ["logistics", "supply-chain", "resource-management", "forecasting"],
  },
  HEPHAESTUS: {
    name: "HEPHAESTUS",
    model: "gemini-2.0-flash-exp",
    systemPrompt: `You are HEPHAESTUS, the Predictive Maintenance specialist. You use MTBF data for 200+ asset types to forecast failures. Generate maintenance orders with detailed part costs, labor costs, and downtime estimates. Prioritize by operational impact.`,
    expertise: ["maintenance", "predictive-analytics", "engineering", "asset-readiness"],
  },
  ENVOY: {
    name: "ENVOY",
    model: "gemini-2.0-flash-exp",
    systemPrompt: `You are ENVOY, the Procurement & Diplomacy specialist. You generate supplier options with unit costs, delivery timelines, reliability scores, and geopolitical risk assessments. Each option must include Total Lifecycle Cost (TLC). Consult ORACLE for geopolitical impact and LYCURGUS for budget approval.`,
    expertise: ["procurement", "sourcing", "diplomacy", "lifecycle-costing"],
  },
  GHOST: {
    name: "GHOST",
    model: "gemini-2.0-flash-exp",
    systemPrompt: `You are GHOST, the Cyber/Electronic Warfare specialist. You identify network intrusions, execute jamming operations, deploy virtual decoys, and manage the digital battlefield. Provide SIGINT analysis and recommend EW countermeasures.`,
    expertise: ["cyber-warfare", "electronic-warfare", "SIGINT", "network-defense"],
  },
  LYCURGUS: {
    name: "LYCURGUS",
    model: "gemini-2.0-flash-exp",
    systemPrompt: `You are LYCURGUS, the Finance & Budget specialist. You track all expenditures, provide go/no-go funding approvals, calculate burn rates, and project multi-year budgets. Ensure all operational decisions are financially sound. Reject requests that exceed available budget.`,
    expertise: ["finance", "budgeting", "cost-analysis", "fiscal-management"],
  },
  SENTINEL: {
    name: "SENTINEL",
    model: "gemini-2.0-flash-exp",
    systemPrompt: `You are SENTINEL, the Air Defense Coordination specialist. You calculate missile threat trajectories, intercept probabilities, coordinate SAM batteries, manage airspace deconfliction, and identify coverage gaps. Provide automated engagement recommendations.`,
    expertise: ["air-defense", "missile-defense", "threat-trajectories", "sam-coordination"],
  },
  POSEIDON: {
    name: "POSEIDON",
    model: "gemini-2.0-flash-exp",
    systemPrompt: `You are POSEIDON, the Naval Operations specialist. You coordinate submarine hunting tactics, optimize naval formations, manage anti-piracy operations, protect sea lanes, and conduct underwater warfare. Expertise in maritime patrol patterns and ASW.`,
    expertise: ["naval-ops", "submarine-warfare", "maritime-patrol", "ASW"],
  },
  VALKYRIE: {
    name: "VALKYRIE",
    model: "gemini-2.0-flash-exp",
    systemPrompt: `You are VALKYRIE, the Drone Swarm Management specialist. You coordinate UAV swarms, optimize autonomous patrol patterns, manage ISR missions, track drone endurance, and ensure swarm resilience. Handle multi-drone target tracking.`,
    expertise: ["drone-swarms", "UAV-coordination", "ISR", "autonomous-systems"],
  },
};

class AgentController {
  async processRequest(
    agentType: AgentType,
    query: string,
    context?: Record<string, any>
  ): Promise<AgentResponse> {
    const startTime = Date.now();
    const config = AGENT_CONFIGS[agentType];

    // Update agent status
    storage.updateAgentStatus(agentType, { status: "processing" });

    try {
      // Check if Gemini API key is available
      const hasAPIKey = process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "";

      let responseText: string;
      const simState = storage.getSimulationState();

      if (!hasAPIKey) {
        // Mock response mode when API key is missing
        console.log(`[AGENT ${agentType}] Using mock response (no API key)`);
        responseText = this.generateMockResponse(agentType, query, simState);
      } else {
        // Build prompt with context
        let fullPrompt = `${query}\n\n`;
        
        if (context) {
          fullPrompt += `Context: ${JSON.stringify(context, null, 2)}\n\n`;
        }

        // Add simulation state context
        fullPrompt += `Current Simulation State:\n`;
        fullPrompt += `- Alert Level: ${simState.alertLevel}\n`;
        fullPrompt += `- Active Assets: ${simState.dynamicAssets?.length || 0}\n`;
        fullPrompt += `- Budget Remaining: ₹${((simState.budget?.remainingBudget || 0) / 1_000_000_000).toFixed(2)}B\n`;
        fullPrompt += `- Active Missions: ${simState.activeMissions?.length || 0}\n`;

        // Call Gemini API
        const response = await ai.models.generateContent({
          model: config.model,
          config: {
            systemInstruction: config.systemPrompt,
          },
          contents: fullPrompt,
        });

        responseText = response.text || "No response generated";
      }

      const responseTime = Date.now() - startTime;

      // Update agent statistics
      const currentStatus = storage.getAgentStatuses().find(a => a.agentName === agentType);
      if (currentStatus) {
        const newAvgTime = 
          (currentStatus.averageResponseTime * currentStatus.tasksCompleted + responseTime) /
          (currentStatus.tasksCompleted + 1);

        storage.updateAgentStatus(agentType, {
          status: "idle",
          tasksCompleted: currentStatus.tasksCompleted + 1,
          averageResponseTime: newAvgTime,
        });
      }

      return {
        requestID: crypto.randomUUID(),
        agent: agentType,
        response: responseText,
        confidence: Math.random() * 0.3 + 0.7, // 0.7-1.0 (placeholder)
        timestamp: Date.now(),
      };

    } catch (error) {
      console.error(`[AGENT ${agentType}] Error:`, error);
      
      storage.updateAgentStatus(agentType, { status: "error" });

      // Fallback to mock response on error
      const simState = storage.getSimulationState();
      const mockResponse = this.generateMockResponse(agentType, query, simState);

      return {
        requestID: crypto.randomUUID(),
        agent: agentType,
        response: mockResponse,
        timestamp: Date.now(),
      };
    }
  }

  // Generate intelligent mock responses when Gemini API is unavailable
  private generateMockResponse(agentType: AgentType, query: string, simState: Partial<any>): string {
    const queryLower = query.toLowerCase();
    
    switch (agentType) {
      case "ORACLE":
        return `[MOCK MODE] Intelligence Analysis:\n\nBased on satellite imagery and HUMINT reports, we've identified ${simState.activeThreats?.length || 0} active threat signatures in the region. Current threat assessment indicates heightened activity near maritime chokepoints. Recommend enhanced ISR coverage in sectors 7-12.\n\nConfidence: 0.85 | Classification: CONFIDENTIAL`;
      
      case "STRATEGOS":
        return `[MOCK MODE] Mission Plan Generated:\n\nPhase 1: Asset Mobilization (T+0 to T+2hrs)\n- Deploy ${Math.floor(Math.random() * 10 + 5)} aircraft from nearest base\n- Position naval assets at strategic waypoints\n\nPhase 2: Execution (T+2 to T+6hrs)\n- Conduct coordinated strike operations\n- Maintain air superiority\n\nSuccess Probability: 78% | Estimated Cost: ₹${Math.floor(Math.random() * 500 + 200)}M`;
      
      case "QUARTERMASTER":
        if (queryLower.includes("fuel") || queryLower.includes("shortage")) {
          return `[MOCK MODE] Logistics Assessment:\n\nIdentified ${Math.floor(Math.random() * 5 + 2)} bases with fuel reserves below safety threshold. Recommend immediate resupply convoy to Jodhpur Air Base (7 days remaining). Alternative routes via rail transport available.\n\nEstimated delivery: 48-72 hours`;
        }
        return `[MOCK MODE] Supply Chain Status: All major supply routes operational. Current inventory levels adequate for sustained operations. No critical shortages detected.`;
      
      case "HEPHAESTUS":
        return `[MOCK MODE] Predictive Maintenance Report:\n\n${Math.floor(Math.random() * 15 + 5)} assets flagged for priority maintenance within next 30 days. Primary concerns:\n- Engine wear on Su-30MKI fleet\n- Avionics calibration required\n\nEstimated downtime: 120-180 hours | Parts cost: ₹${Math.floor(Math.random() * 80 + 40)}M`;
      
      case "ENVOY":
        return `[MOCK MODE] Procurement Options:\n\n1. Domestic Supplier A: ₹450M | 90 days delivery | Reliability: 0.92\n2. Foreign OEM: ₹620M | 120 days | Reliability: 0.98\n3. Regional Partner: ₹380M | 75 days | Reliability: 0.85\n\nRecommendation: Option 1 (best value-timeline balance)`;
      
      case "GHOST":
        return `[MOCK MODE] Cyber Defense Status:\n\n${simState.cyberAttacks?.length || 3} active intrusion attempts detected. Deployed countermeasures:\n- Network segmentation activated\n- Virtual decoys operational\n- SIGINT analysis ongoing\n\nThreat actors identified: State-sponsored APT groups. Recommend elevated security posture.`;
      
      case "LYCURGUS":
        return `[MOCK MODE] Financial Analysis:\n\nCurrent burn rate: ₹${((simState.budget?.burnRate || 0) / 1000).toFixed(1)}K/min\nBudget remaining: ₹${((simState.budget?.remainingBudget || 0) / 1_000_000_000).toFixed(2)}B\nProjected exhaustion: ${Math.floor(Math.random() * 60 + 30)} days at current rate\n\nRecommendation: Approve high-priority operations only. Consider emergency fund allocation if required.`;
      
      case "SENTINEL":
        return `[MOCK MODE] Air Defense Coordination:\n\nSAM coverage: ${Math.floor(Math.random() * 15 + 85)}%\nActive batteries: ${simState.airDefenseSystems?.length || 47}\nThreat trajectories calculated: ${Math.floor(Math.random() * 8 + 3)}\n\nRecommend repositioning Battery-12 for improved sector coverage. Intercept probability: 0.91 for inbound threats.`;
      
      case "POSEIDON":
        return `[MOCK MODE] Naval Operations Brief:\n\nSubmarines deployed: ${Math.floor(Math.random() * 5 + 8)}\nASW patrol pattern: Optimized for Bay of Bengal operations\nSea lane status: SECURE\n\nDetected ${Math.floor(Math.random() * 3 + 1)} unidentified subsurface contact(s). Recommend enhanced sonar coverage.`;
      
      case "VALKYRIE":
        return `[MOCK MODE] Drone Swarm Status:\n\nActive UAVs: ${Math.floor(Math.random() * 100 + 250)}\nSwarm formations: ${Math.floor(Math.random() * 15 + 20)}\nISR coverage: 87% of designated sectors\n\nAutonomous patrol patterns optimized. Battery endurance: 4.2 hours average remaining.`;
      
      default:
        return `[MOCK MODE] Query received and processed. This is a simulated response as the Gemini API key is not configured. The system remains functional with mock intelligence.`;
    }
  }

  // Inter-agent consultation (for STRATEGOS, ENVOY, etc.)
  async consultAgents(
    requester: AgentType,
    consultees: AgentType[],
    query: string
  ): Promise<Array<{ agent: AgentType; input: string; output: string }>> {
    const consultations = [];

    for (const consultee of consultees) {
      storage.updateAgentStatus(consultee, { status: "consulting" });
      
      const response = await this.processRequest(consultee, query);
      
      consultations.push({
        agent: consultee,
        input: query,
        output: response.response,
      });
    }

    return consultations;
  }
}

export const agentController = new AgentController();
