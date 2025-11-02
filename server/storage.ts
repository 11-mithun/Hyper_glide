import type { 
  SimulationState, 
  DynamicAsset,
  AgentStatus,
  AgentType,
  MissionPlan,
  Transaction
} from "@shared/schema";

export interface IStorage {
  // Simulation state
  getSimulationState(): Partial<SimulationState>;
  updateSimulationState(updates: Partial<SimulationState>): void;
  
  // Assets
  getAsset(id: string): DynamicAsset | undefined;
  updateAssets(assets: DynamicAsset[]): void;
  
  // Agents
  getAgentStatuses(): AgentStatus[];
  updateAgentStatus(agent: AgentType, status: Partial<AgentStatus>): void;
  
  // Missions
  addMission(mission: MissionPlan): void;
  
  // Transactions
  addTransaction(transaction: Transaction): void;
  
  // Training data (for AI agents)
  getTrainingData(agentType: AgentType): any[];
}

export class MemStorage implements IStorage {
  private state: Partial<SimulationState>;

  constructor() {
    // Initialize with empty state - will be populated by seed generator
    this.state = {
      simulationTime: Date.now(),
      timeMultiplier: 1,
      alertLevel: "DEFCON 5",
      dynamicAssets: [],
      airBases: [],
      navalBases: [],
      armyBases: [],
      airDefenseSystems: [],
      missileSilos: [],
      groundForceUnits: [],
      activeMissions: [],
      activeThreats: [],
      supplyRoutes: [],
      maintenanceOrders: [],
      procurementRequests: [],
      cyberAttacks: [],
      jammingZones: [],
      decoyAssets: [],
      budget: {
        totalBudget: 500_000_000_000, // ₹500B
        remainingBudget: 500_000_000_000,
        burnRate: 0,
        spendingByCategory: {},
        emergencyReserve: 50_000_000_000,
        lastUpdated: Date.now(),
      },
      recentTransactions: [],
      agentStatuses: [
        { agentName: "ORACLE", status: "idle", lastActivity: Date.now(), tasksCompleted: 0, averageResponseTime: 0 },
        { agentName: "STRATEGOS", status: "idle", lastActivity: Date.now(), tasksCompleted: 0, averageResponseTime: 0 },
        { agentName: "QUARTERMASTER", status: "idle", lastActivity: Date.now(), tasksCompleted: 0, averageResponseTime: 0 },
        { agentName: "HEPHAESTUS", status: "idle", lastActivity: Date.now(), tasksCompleted: 0, averageResponseTime: 0 },
        { agentName: "ENVOY", status: "idle", lastActivity: Date.now(), tasksCompleted: 0, averageResponseTime: 0 },
        { agentName: "GHOST", status: "idle", lastActivity: Date.now(), tasksCompleted: 0, averageResponseTime: 0 },
        { agentName: "LYCURGUS", status: "idle", lastActivity: Date.now(), tasksCompleted: 0, averageResponseTime: 0 },
        { agentName: "SENTINEL", status: "idle", lastActivity: Date.now(), tasksCompleted: 0, averageResponseTime: 0 },
        { agentName: "POSEIDON", status: "idle", lastActivity: Date.now(), tasksCompleted: 0, averageResponseTime: 0 },
        { agentName: "VALKYRIE", status: "idle", lastActivity: Date.now(), tasksCompleted: 0, averageResponseTime: 0 },
      ],
    };
  }

  getSimulationState(): Partial<SimulationState> {
    return this.state;
  }

  updateSimulationState(updates: Partial<SimulationState>): void {
    this.state = { ...this.state, ...updates };
  }

  getAsset(id: string): DynamicAsset | undefined {
    return this.state.dynamicAssets?.find(a => a.assetID === id);
  }

  updateAssets(assets: DynamicAsset[]): void {
    if (!this.state.dynamicAssets) {
      this.state.dynamicAssets = [];
    }

    // Update existing assets
    const assetMap = new Map(this.state.dynamicAssets.map(a => [a.assetID, a]));
    assets.forEach(asset => {
      assetMap.set(asset.assetID, asset);
    });
    this.state.dynamicAssets = Array.from(assetMap.values());
  }

  getAgentStatuses(): AgentStatus[] {
    return this.state.agentStatuses || [];
  }

  updateAgentStatus(agent: AgentType, status: Partial<AgentStatus>): void {
    if (!this.state.agentStatuses) return;

    const index = this.state.agentStatuses.findIndex(a => a.agentName === agent);
    if (index !== -1) {
      this.state.agentStatuses[index] = {
        ...this.state.agentStatuses[index],
        ...status,
        lastActivity: Date.now(),
      };
    }
  }

  addMission(mission: MissionPlan): void {
    if (!this.state.activeMissions) {
      this.state.activeMissions = [];
    }
    this.state.activeMissions.push(mission);
  }

  addTransaction(transaction: Transaction): void {
    if (!this.state.recentTransactions) {
      this.state.recentTransactions = [];
    }
    this.state.recentTransactions.unshift(transaction);
    
    // Keep only last 100
    if (this.state.recentTransactions.length > 100) {
      this.state.recentTransactions = this.state.recentTransactions.slice(0, 100);
    }

    // Update budget
    if (this.state.budget) {
      this.state.budget.remainingBudget -= transaction.amount;
      this.state.budget.spendingByCategory[transaction.category] = 
        (this.state.budget.spendingByCategory[transaction.category] || 0) + transaction.amount;
      this.state.budget.lastUpdated = Date.now();
    }
  }

  getTrainingData(agentType: AgentType): any[] {
    // Placeholder - training data would be loaded from seed
    return [];
  }

  // Seed initialization method
  initializeFromSeed(seedData: Partial<SimulationState>): void {
    this.state = { ...this.state, ...seedData };
    console.log(`[STORAGE] Initialized with ${this.state.dynamicAssets?.length || 0} assets`);
  }
}

export const storage = new MemStorage();
