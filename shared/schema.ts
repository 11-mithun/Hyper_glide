import { z } from "zod";

// ============================================================================
// SIMULATION STATE SCHEMA - All data models for Project Hyperion 2.0
// ============================================================================

// Asset location coordinates
export const locationSchema = z.object({
  lat: z.number().min(-90).max(90),
  lon: z.number().min(-180).max(180),
  alt_or_depth: z.number().optional(), // altitude (meters) or depth (meters, negative)
});

export type Location = z.infer<typeof locationSchema>;

// Resource levels for military assets
export const resourceLevelsSchema = z.object({
  fuel: z.number().min(0).max(100),
  munitions_primary: z.number().min(0),
  munitions_secondary: z.number().min(0),
  parts_inventory: z.number().min(0).optional(),
});

export type ResourceLevels = z.infer<typeof resourceLevelsSchema>;

// Asset status enumeration
export const assetStatusSchema = z.enum([
  "Operational",
  "Maintenance",
  "Damaged",
  "Deployed",
  "Standby",
  "Critical"
]);

export type AssetStatus = z.infer<typeof assetStatusSchema>;

// Asset types for categorization
export const assetTypeSchema = z.enum([
  // Air Force
  "Su-30MKI", "Rafale", "Tejas", "MiG-29", "Mirage 2000",
  "Heron Drone", "Predator Drone", "MALE UAV", "Rustom-2",
  // Navy
  "Kolkata-class Destroyer", "Shivalik-class Frigate", "Kamorta-class Corvette",
  "Scorpène-class Submarine", "Arihant-class Submarine", "Kilo-class Submarine",
  "INS Vikrant Carrier", "Brahmos Missile Boat",
  // Army
  "T-90 Tank", "Arjun MBT", "BMP-2 IFV", "Akash SAM Battery",
  "Pinaka MLRS", "Dhanush Artillery", "Infantry Unit",
  // Cyber/EW
  "EW_Decoy_Emitter", "Cyber_Defense_Node", "SIGINT_Station",
  "Jamming_Platform", "Radar_System"
]);

export type AssetType = z.infer<typeof assetTypeSchema>;

// Dynamic asset (100,000+ in simulation)
export const dynamicAssetSchema = z.object({
  assetID: z.string().uuid(),
  type: assetTypeSchema,
  status: assetStatusSchema,
  currentLocation: locationSchema,
  destinationLocation: locationSchema.optional(),
  patrol_path: z.array(locationSchema).optional(),
  lastServiceDate: z.number(), // Unix timestamp
  meanTimeBetweenFailure: z.number(), // hours
  unitCost: z.number(), // rupees
  costPerMinute_Operating: z.number(), // rupees per minute
  stealth_status: z.enum(["normal", "stealth", "silent"]).optional(),
  resource_levels: resourceLevelsSchema,
  assignedBase: z.string().optional(),
  missionID: z.string().optional(),
  crew_count: z.number().optional(),
});

export type DynamicAsset = z.infer<typeof dynamicAssetSchema>;

// Static base infrastructure
export const baseSchema = z.object({
  baseID: z.string().uuid(),
  name: z.string(),
  type: z.enum(["airBase", "navalBase", "armyBase"]),
  location: locationSchema,
  capacity: z.number(),
  currentOccupancy: z.number(),
  inventory: resourceLevelsSchema,
  status: z.enum(["Active", "Alert", "Compromised", "Maintenance"]),
  defenseLevel: z.number().min(1).max(5),
});

export type Base = z.infer<typeof baseSchema>;

// Air defense systems
export const airDefenseSystemSchema = z.object({
  systemID: z.string().uuid(),
  name: z.string(),
  type: z.enum(["S-400", "Akash", "Barak-8", "SPYDER", "Patriot"]),
  location: locationSchema,
  coverageRadius: z.number(), // kilometers
  status: assetStatusSchema,
  interceptsAvailable: z.number(),
  targetingCapability: z.enum(["low", "medium", "high", "multi-target"]),
});

export type AirDefenseSystem = z.infer<typeof airDefenseSystemSchema>;

// Missile silos
export const missileSiloSchema = z.object({
  siloID: z.string().uuid(),
  name: z.string(),
  location: locationSchema,
  missileType: z.enum(["Agni-V", "Prithvi-II", "BrahMos", "Nirbhay", "K-4"]),
  status: z.enum(["Ready", "Loading", "Maintenance", "Standby"]),
  readyMissiles: z.number(),
  totalCapacity: z.number(),
});

export type MissileSilo = z.infer<typeof missileSiloSchema>;

// Ground force units
export const groundForceUnitSchema = z.object({
  unitID: z.string().uuid(),
  name: z.string(),
  type: z.enum(["Infantry", "Armored", "Artillery", "Special Forces", "Engineering"]),
  location: locationSchema,
  strength: z.number(), // number of personnel
  vehicles: z.number(),
  status: assetStatusSchema,
  deployedSince: z.number().optional(),
});

export type GroundForceUnit = z.infer<typeof groundForceUnitSchema>;

// ============================================================================
// AI AGENT SCHEMAS
// ============================================================================

// Agent types
export const agentTypeSchema = z.enum([
  "ORACLE",      // Intelligence & Analysis
  "STRATEGOS",   // Mission Planning
  "QUARTERMASTER", // Logistics & Resource
  "HEPHAESTUS",  // Predictive Maintenance
  "ENVOY",       // Procurement & Diplomacy
  "GHOST",       // Cyber/Electronic Warfare
  "LYCURGUS",    // Finance & Budget
  "SENTINEL",    // Air Defense Coordination
  "POSEIDON",    // Naval Operations
  "VALKYRIE"     // Drone Swarm Management
]);

export type AgentType = z.infer<typeof agentTypeSchema>;

// Agent status
export const agentStatusSchema = z.object({
  agentName: agentTypeSchema,
  status: z.enum(["idle", "processing", "consulting", "error"]),
  lastActivity: z.number(), // timestamp
  tasksCompleted: z.number(),
  averageResponseTime: z.number(), // milliseconds
});

export type AgentStatus = z.infer<typeof agentStatusSchema>;

// Agent request/response
export const agentRequestSchema = z.object({
  requestID: z.string().uuid(),
  agent: agentTypeSchema,
  query: z.string(),
  context: z.record(z.any()).optional(),
  requireConsultation: z.array(agentTypeSchema).optional(),
});

export type AgentRequest = z.infer<typeof agentRequestSchema>;

export const agentResponseSchema = z.object({
  requestID: z.string().uuid(),
  agent: agentTypeSchema,
  response: z.string(),
  data: z.record(z.any()).optional(),
  consultations: z.array(z.object({
    agent: agentTypeSchema,
    input: z.string(),
    output: z.string(),
  })).optional(),
  confidence: z.number().min(0).max(1).optional(),
  timestamp: z.number(),
});

export type AgentResponse = z.infer<typeof agentResponseSchema>;

// ============================================================================
// MISSION & PLANNING SCHEMAS
// ============================================================================

export const missionPhaseSchema = z.object({
  phaseID: z.string().uuid(),
  phaseName: z.string(),
  description: z.string(),
  assets: z.array(z.string()), // assetIDs
  waypoints: z.array(locationSchema),
  estimatedDuration: z.number(), // minutes
  estimatedCost: z.number(), // rupees
  riskLevel: z.enum(["low", "medium", "high", "critical"]),
});

export type MissionPhase = z.infer<typeof missionPhaseSchema>;

export const missionPlanSchema = z.object({
  missionID: z.string().uuid(),
  missionName: z.string(),
  objective: z.string(),
  phases: z.array(missionPhaseSchema),
  totalCost: z.number(),
  totalDuration: z.number(),
  successProbability: z.number().min(0).max(1),
  resourceRequirements: resourceLevelsSchema,
  approvalStatus: z.enum(["pending", "approved", "rejected", "in_progress", "completed"]),
  createdBy: z.literal("STRATEGOS"),
  createdAt: z.number(),
});

export type MissionPlan = z.infer<typeof missionPlanSchema>;

// ============================================================================
// THREAT & INTELLIGENCE SCHEMAS
// ============================================================================

export const threatLevelSchema = z.enum([
  "minimal",
  "low",
  "moderate",
  "substantial",
  "severe",
  "critical"
]);

export type ThreatLevel = z.infer<typeof threatLevelSchema>;

export const threatSchema = z.object({
  threatID: z.string().uuid(),
  type: z.enum(["air", "naval", "ground", "cyber", "missile", "unknown"]),
  location: locationSchema,
  predictedPath: z.array(locationSchema).optional(),
  threatLevel: threatLevelSchema,
  confidence: z.number().min(0).max(1),
  detectedAt: z.number(),
  source: z.string(), // ORACLE, SENTINEL, etc.
});

export type Threat = z.infer<typeof threatSchema>;

// ============================================================================
// LOGISTICS & SUPPLY SCHEMAS
// ============================================================================

export const supplyRouteSchema = z.object({
  routeID: z.string().uuid(),
  from: z.string(), // baseID
  to: z.string(), // baseID
  status: z.enum(["healthy", "strained", "broken", "under_attack"]),
  cargo: resourceLevelsSchema,
  estimatedDelivery: z.number(), // timestamp
  convoyAssets: z.array(z.string()), // assetIDs
});

export type SupplyRoute = z.infer<typeof supplyRouteSchema>;

export const maintenanceOrderSchema = z.object({
  orderID: z.string().uuid(),
  assetID: z.string(),
  issueDescription: z.string(),
  partsRequired: z.array(z.object({
    partName: z.string(),
    quantity: z.number(),
    unitCost: z.number(),
  })),
  laborCost: z.number(),
  totalCost: z.number(),
  estimatedDowntime: z.number(), // hours
  priority: z.enum(["low", "medium", "high", "urgent"]),
  createdBy: z.literal("HEPHAESTUS"),
  createdAt: z.number(),
  status: z.enum(["pending", "approved", "in_progress", "completed"]),
});

export type MaintenanceOrder = z.infer<typeof maintenanceOrderSchema>;

// ============================================================================
// PROCUREMENT SCHEMAS
// ============================================================================

export const supplierOptionSchema = z.object({
  supplierID: z.string().uuid(),
  supplierName: z.string(),
  country: z.string(),
  itemDescription: z.string(),
  unitCost: z.number(),
  quantity: z.number(),
  totalCost: z.number(),
  deliveryTimeline: z.number(), // days
  reliabilityScore: z.number().min(0).max(100),
  geopoliticalRisk: z.enum(["low", "medium", "high"]),
  totalLifecycleCost: z.number(),
});

export type SupplierOption = z.infer<typeof supplierOptionSchema>;

export const procurementRequestSchema = z.object({
  requestID: z.string().uuid(),
  itemType: z.string(),
  quantity: z.number(),
  urgency: z.enum(["routine", "priority", "urgent", "emergency"]),
  requestedBy: agentTypeSchema,
  supplierOptions: z.array(supplierOptionSchema),
  selectedSupplier: z.string().uuid().optional(),
  budgetApproval: z.enum(["pending", "approved", "denied"]).optional(),
  createdAt: z.number(),
});

export type ProcurementRequest = z.infer<typeof procurementRequestSchema>;

// ============================================================================
// CYBER/EW SCHEMAS
// ============================================================================

export const cyberAttackSchema = z.object({
  attackID: z.string().uuid(),
  type: z.enum(["intrusion", "ddos", "malware", "phishing", "apt"]),
  targetNode: z.string(), // base or asset ID
  severity: z.enum(["low", "medium", "high", "critical"]),
  detectedAt: z.number(),
  mitigated: z.boolean(),
  source: z.string().optional(),
});

export type CyberAttack = z.infer<typeof cyberAttackSchema>;

export const jammingZoneSchema = z.object({
  zoneID: z.string().uuid(),
  centerLocation: locationSchema,
  radius: z.number(), // kilometers
  frequency: z.string(),
  activatedAt: z.number(),
  duration: z.number(), // minutes
  deployedBy: z.string(), // assetID
});

export type JammingZone = z.infer<typeof jammingZoneSchema>;

export const decoyAssetSchema = z.object({
  decoyID: z.string().uuid(),
  spoofedType: assetTypeSchema,
  location: locationSchema,
  activeUntil: z.number(), // timestamp
  effectiveness: z.number().min(0).max(1),
});

export type DecoyAsset = z.infer<typeof decoyAssetSchema>;

// ============================================================================
// FINANCIAL SCHEMAS
// ============================================================================

export const transactionSchema = z.object({
  transactionID: z.string().uuid(),
  timestamp: z.number(),
  category: z.enum([
    "fuel",
    "munitions",
    "maintenance",
    "procurement",
    "salaries",
    "infrastructure",
    "operations",
    "cyber_defense"
  ]),
  amount: z.number(),
  description: z.string(),
  relatedEntity: z.string().optional(), // assetID, missionID, etc.
});

export type Transaction = z.infer<typeof transactionSchema>;

export const budgetStateSchema = z.object({
  totalBudget: z.number(),
  remainingBudget: z.number(),
  burnRate: z.number(), // rupees per minute
  spendingByCategory: z.record(z.number()),
  emergencyReserve: z.number(),
  lastUpdated: z.number(),
});

export type BudgetState = z.infer<typeof budgetStateSchema>;

// ============================================================================
// COMPLETE SIMULATION STATE
// ============================================================================

export const simulationStateSchema = z.object({
  simulationTime: z.number(), // Unix timestamp
  timeMultiplier: z.number().default(1), // simulation speed
  alertLevel: z.enum(["DEFCON 5", "DEFCON 4", "DEFCON 3", "DEFCON 2", "DEFCON 1"]),
  
  // Static infrastructure
  airBases: z.array(baseSchema),
  navalBases: z.array(baseSchema),
  armyBases: z.array(baseSchema),
  airDefenseSystems: z.array(airDefenseSystemSchema),
  missileSilos: z.array(missileSiloSchema),
  groundForceUnits: z.array(groundForceUnitSchema),
  
  // Dynamic assets (100,000+)
  dynamicAssets: z.array(dynamicAssetSchema),
  
  // Operational data
  activeMissions: z.array(missionPlanSchema),
  activeThreats: z.array(threatSchema),
  supplyRoutes: z.array(supplyRouteSchema),
  maintenanceOrders: z.array(maintenanceOrderSchema),
  procurementRequests: z.array(procurementRequestSchema),
  cyberAttacks: z.array(cyberAttackSchema),
  jammingZones: z.array(jammingZoneSchema),
  decoyAssets: z.array(decoyAssetSchema),
  
  // Financial
  budget: budgetStateSchema,
  recentTransactions: z.array(transactionSchema),
  
  // Agent states
  agentStatuses: z.array(agentStatusSchema),
});

export type SimulationState = z.infer<typeof simulationStateSchema>;

// ============================================================================
// WEBSOCKET MESSAGE SCHEMAS
// ============================================================================

export const wsMessageSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("simulation_diff"),
    data: z.object({
      updatedAssets: z.array(dynamicAssetSchema).optional(),
      newThreats: z.array(threatSchema).optional(),
      budgetUpdate: budgetStateSchema.optional(),
      newTransactions: z.array(transactionSchema).optional(),
      agentStatusUpdate: z.array(agentStatusSchema).optional(),
    }),
    timestamp: z.number(),
  }),
  z.object({
    type: z.literal("agent_response"),
    data: agentResponseSchema,
    timestamp: z.number(),
  }),
  z.object({
    type: z.literal("mission_update"),
    data: missionPlanSchema,
    timestamp: z.number(),
  }),
  z.object({
    type: z.literal("alert"),
    data: z.object({
      level: z.enum(["info", "warning", "critical"]),
      message: z.string(),
      source: z.string(),
    }),
    timestamp: z.number(),
  }),
]);

export type WSMessage = z.infer<typeof wsMessageSchema>;

// ============================================================================
// AGENT TRAINING DATA SCHEMAS
// ============================================================================

export const trainingRecordSchema = z.object({
  recordID: z.string().uuid(),
  agentType: agentTypeSchema,
  recordType: z.enum([
    "historical_mission",
    "maintenance_log",
    "threat_incident",
    "financial_transaction",
    "procurement_event",
    "cyber_incident",
    "logistics_event",
    "air_defense_engagement",
    "naval_operation",
    "drone_mission"
  ]),
  timestamp: z.number(),
  data: z.record(z.any()),
  outcome: z.string(),
  lessons: z.string().optional(),
});

export type TrainingRecord = z.infer<typeof trainingRecordSchema>;
