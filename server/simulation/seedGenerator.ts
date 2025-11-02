import type { SimulationState, DynamicAsset, Base, AirDefenseSystem } from "@shared/schema";
import { storage } from "../storage";

// Generate mock simulation data (100,000+ assets)
export function generateSeedData(): Partial<SimulationState> {
  console.log("[SEED] Generating simulation data...");

  const seed: Partial<SimulationState> = {
    simulationTime: Date.now(),
    timeMultiplier: 1,
    alertLevel: "DEFCON 4",
    
    // Generate bases
    airBases: generateAirBases(20),
    navalBases: generateNavalBases(10),
    armyBases: generateArmyBases(15),
    
    // Generate defense systems
    airDefenseSystems: generateAirDefenseSystems(50),
    missileSilos: generateMissileSilos(25),
    groundForceUnits: generateGroundUnits(100),
    
    // Generate dynamic assets (configurable for performance)
    // For production: 100,000+ | For demo/development: 1,000-10,000
    dynamicAssets: generateDynamicAssets(10000), // 10K assets for reasonable performance
    
    // Initialize operational data
    activeMissions: [],
    activeThreats: generateThreats(5),
    supplyRoutes: [],
    maintenanceOrders: [],
    procurementRequests: [],
    cyberAttacks: generateCyberAttacks(3),
    jammingZones: [],
    decoyAssets: [],
    
    // Budget
    budget: {
      totalBudget: 500_000_000_000,
      remainingBudget: 480_000_000_000,
      burnRate: 1_500_000, // ₹1.5M per minute
      spendingByCategory: {
        fuel: 45_000_000_000,
        munitions: 30_000_000_000,
        maintenance: 15_000_000_000,
        operations: 10_000_000_000,
      },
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

  const totalAssets = seed.dynamicAssets?.length || 0;
  const totalBases = (seed.airBases?.length || 0) + (seed.navalBases?.length || 0) + (seed.armyBases?.length || 0);
  const totalDefense = (seed.airDefenseSystems?.length || 0) + (seed.missileSilos?.length || 0);
  
  console.log(`[SEED] Generated simulation data:`);
  console.log(`  - ${totalAssets.toLocaleString()} dynamic assets`);
  console.log(`  - ${totalBases} military bases`);
  console.log(`  - ${totalDefense} defense systems`);
  console.log(`  - ${seed.activeThreats?.length || 0} initial threats`);
  console.log(`  - ${seed.cyberAttacks?.length || 0} cyber incidents`);
  
  return seed;
}

// Helper functions to generate mock data
function generateAirBases(count: number): Base[] {
  const bases: Base[] = [];
  const locations = [
    { name: "Jodhpur Air Base", lat: 26.2389, lon: 73.0243 },
    { name: "Ambala Air Base", lat: 30.3752, lon: 76.7821 },
    { name: "Halwara Air Base", lat: 30.7489, lon: 75.6336 },
    { name: "Pathankot Air Base", lat: 32.2332, lon: 75.6347 },
    { name: "Adampur Air Base", lat: 31.4334, lon: 75.7584 },
    { name: "Agra Air Base", lat: 27.1559, lon: 77.9607 },
    { name: "Gorakhpur Air Base", lat: 26.7393, lon: 83.4499 },
    { name: "Kalaikunda Air Base", lat: 22.3435, lon: 87.2296 },
    { name: "Bagdogra Air Base", lat: 26.6815, lon: 88.3286 },
    { name: "Pune Air Base", lat: 18.5822, lon: 73.9197 },
  ];

  for (let i = 0; i < count; i++) {
    const loc = locations[i % locations.length];
    bases.push({
      baseID: crypto.randomUUID(),
      name: loc.name,
      type: "airBase",
      location: { lat: loc.lat + (Math.random() - 0.5) * 0.1, lon: loc.lon + (Math.random() - 0.5) * 0.1 },
      capacity: 50 + Math.floor(Math.random() * 100),
      currentOccupancy: 20 + Math.floor(Math.random() * 80),
      inventory: {
        fuel: 60 + Math.random() * 40,
        munitions_primary: 100 + Math.floor(Math.random() * 500),
        munitions_secondary: 200 + Math.floor(Math.random() * 1000),
      },
      status: "Active",
      defenseLevel: 3 + Math.floor(Math.random() * 3),
    });
  }

  return bases;
}

function generateNavalBases(count: number): Base[] {
  const bases: Base[] = [];
  const locations = [
    { name: "INS Vikramaditya Karwar", lat: 14.8167, lon: 74.1167 },
    { name: "INS Mumbai", lat: 18.9220, lon: 72.8347 },
    { name: "INS Kochi", lat: 9.9312, lon: 76.2673 },
    { name: "INS Visakhapatnam", lat: 17.6868, lon: 83.2185 },
    { name: "INS Kolkata", lat: 22.5726, lon: 88.3639 },
  ];

  for (let i = 0; i < count; i++) {
    const loc = locations[i % locations.length];
    bases.push({
      baseID: crypto.randomUUID(),
      name: loc.name,
      type: "navalBase",
      location: { lat: loc.lat + (Math.random() - 0.5) * 0.1, lon: loc.lon + (Math.random() - 0.5) * 0.1 },
      capacity: 20 + Math.floor(Math.random() * 50),
      currentOccupancy: 10 + Math.floor(Math.random() * 40),
      inventory: {
        fuel: 70 + Math.random() * 30,
        munitions_primary: 50 + Math.floor(Math.random() * 200),
        munitions_secondary: 100 + Math.floor(Math.random() * 500),
      },
      status: "Active",
      defenseLevel: 4,
    });
  }

  return bases;
}

function generateArmyBases(count: number): Base[] {
  const bases: Base[] = [];
  for (let i = 0; i < count; i++) {
    bases.push({
      baseID: crypto.randomUUID(),
      name: `Army Base ${i + 1}`,
      type: "armyBase",
      location: { lat: 10 + Math.random() * 25, lon: 70 + Math.random() * 25 },
      capacity: 100 + Math.floor(Math.random() * 500),
      currentOccupancy: 50 + Math.floor(Math.random() * 400),
      inventory: {
        fuel: 50 + Math.random() * 50,
        munitions_primary: 500 + Math.floor(Math.random() * 2000),
        munitions_secondary: 1000 + Math.floor(Math.random() * 5000),
      },
      status: "Active",
      defenseLevel: 2 + Math.floor(Math.random() * 3),
    });
  }
  return bases;
}

function generateAirDefenseSystems(count: number): AirDefenseSystem[] {
  const systems: AirDefenseSystem[] = [];
  const types: Array<"S-400" | "Akash" | "Barak-8" | "SPYDER" | "Patriot"> = 
    ["S-400", "Akash", "Barak-8", "SPYDER", "Patriot"];

  for (let i = 0; i < count; i++) {
    systems.push({
      systemID: crypto.randomUUID(),
      name: `SAM-${i + 1}`,
      type: types[Math.floor(Math.random() * types.length)],
      location: { lat: 10 + Math.random() * 25, lon: 70 + Math.random() * 25 },
      coverageRadius: 50 + Math.random() * 250,
      status: "Operational",
      interceptsAvailable: 4 + Math.floor(Math.random() * 12),
      targetingCapability: "multi-target",
    });
  }

  return systems;
}

function generateMissileSilos(count: number) {
  return []; // Simplified
}

function generateGroundUnits(count: number) {
  return []; // Simplified
}

function generateDynamicAssets(count: number): DynamicAsset[] {
  const assets: DynamicAsset[] = [];
  const types = [
    "Su-30MKI", "Rafale", "Tejas", "MiG-29", "Heron Drone",
    "Kolkata-class Destroyer", "Scorpène-class Submarine",
    "T-90 Tank", "Arjun MBT"
  ];

  for (let i = 0; i < count; i++) {
    const type = types[Math.floor(Math.random() * types.length)];
    const isSubmarine = type.includes("Submarine");

    assets.push({
      assetID: crypto.randomUUID(),
      type: type as any,
      status: Math.random() > 0.1 ? "Operational" : "Maintenance",
      currentLocation: {
        lat: 10 + Math.random() * 25,
        lon: 70 + Math.random() * 25,
        alt_or_depth: isSubmarine ? -(50 + Math.random() * 200) : 1000 + Math.random() * 10000,
      },
      lastServiceDate: Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000, // Last 90 days
      meanTimeBetweenFailure: 500 + Math.random() * 1500,
      unitCost: 100_000_000 + Math.random() * 1_900_000_000,
      costPerMinute_Operating: 100 + Math.random() * 1000,
      resource_levels: {
        fuel: 20 + Math.random() * 80,
        munitions_primary: Math.floor(Math.random() * 20),
        munitions_secondary: Math.floor(Math.random() * 50),
      },
      stealth_status: isSubmarine ? "stealth" : "normal",
    });
  }

  return assets;
}

function generateThreats(count: number) {
  const threats = [];
  for (let i = 0; i < count; i++) {
    threats.push({
      threatID: crypto.randomUUID(),
      type: "naval" as const,
      location: { lat: 15 + Math.random() * 10, lon: 80 + Math.random() * 10 },
      threatLevel: "substantial" as const,
      confidence: 0.75 + Math.random() * 0.2,
      detectedAt: Date.now(),
      source: "ORACLE",
    });
  }
  return threats;
}

function generateCyberAttacks(count: number) {
  const attacks = [];
  for (let i = 0; i < count; i++) {
    attacks.push({
      attackID: crypto.randomUUID(),
      type: "intrusion" as const,
      targetNode: `node-${Math.floor(Math.random() * 50)}`,
      severity: "medium" as const,
      detectedAt: Date.now(),
      mitigated: false,
    });
  }
  return attacks;
}

// Initialize seed data on server start
export function initializeSeed() {
  const seedData = generateSeedData();
  storage.initializeFromSeed(seedData);
}
