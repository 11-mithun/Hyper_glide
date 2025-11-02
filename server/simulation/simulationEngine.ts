import { EventEmitter } from "events";
import { storage } from "../storage";
import type { DynamicAsset, Transaction } from "@shared/schema";

class SimulationEngine extends EventEmitter {
  private isRunning = false;
  private tickInterval: NodeJS.Timeout | null = null;
  private readonly TICK_RATE_MS = 5000; // 5 seconds per tick

  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    console.log("[SIMULATION] Engine started");

    // Run simulation loop
    this.tickInterval = setInterval(() => {
      this.tick();
    }, this.TICK_RATE_MS);
  }

  stop() {
    if (!this.isRunning) return;

    this.isRunning = false;
    if (this.tickInterval) {
      clearInterval(this.tickInterval);
      this.tickInterval = null;
    }
    console.log("[SIMULATION] Engine stopped");
  }

  private tick() {
    const state = storage.getSimulationState();
    const now = Date.now();

    // Update simulation time
    storage.updateSimulationState({
      simulationTime: now,
    });

    // Update assets (simplified - would be more complex with real physics)
    if (state.dynamicAssets && state.dynamicAssets.length > 0) {
      const updatedAssets: DynamicAsset[] = [];
      const transactions: Transaction[] = [];

      // Process a sample of assets each tick (for performance)
      const sampleSize = Math.min(100, state.dynamicAssets.length);
      const sample = state.dynamicAssets.slice(0, sampleSize);

      sample.forEach(asset => {
        // Calculate fuel consumption (if operational)
        if (asset.status === "Operational" || asset.status === "Deployed") {
          const fuelConsumption = 0.05; // 0.05% per tick
          const newFuel = Math.max(0, asset.resource_levels.fuel - fuelConsumption);

          // Calculate operating cost
          const costPerTick = asset.costPerMinute_Operating * (this.TICK_RATE_MS / 60000);

          // Create transaction
          transactions.push({
            transactionID: crypto.randomUUID(),
            timestamp: now,
            category: "operations",
            amount: costPerTick,
            description: `${asset.type} operational cost`,
            relatedEntity: asset.assetID,
          });

          // Update asset
          updatedAssets.push({
            ...asset,
            resource_levels: {
              ...asset.resource_levels,
              fuel: newFuel,
            },
            // If fuel critical, change status
            status: newFuel < 10 ? "Maintenance" : asset.status,
          });
        }
      });

      // Apply updates
      if (updatedAssets.length > 0) {
        storage.updateAssets(updatedAssets);
      }

      // Add transactions
      transactions.forEach(txn => {
        storage.addTransaction(txn);
      });

      // Calculate new burn rate
      const totalCostThisTick = transactions.reduce((sum, txn) => sum + txn.amount, 0);
      const burnRate = (totalCostThisTick / this.TICK_RATE_MS) * 60000; // Per minute

      if (state.budget) {
        storage.updateSimulationState({
          budget: {
            ...state.budget,
            burnRate,
            lastUpdated: now,
          },
        });
      }

      // Emit update event
      this.emit("update", {
        updatedAssets,
        newTransactions: transactions,
        budgetUpdate: state.budget,
        agentStatusUpdate: storage.getAgentStatuses(),
      });
    }
  }
}

export const simulationEngine = new SimulationEngine();
