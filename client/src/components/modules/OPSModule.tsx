import { useState } from "react";
import { motion } from "framer-motion";
import { useSimulation } from "@/context/SimulationContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Target, Plus, DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function OPSModule() {
  const { sendAgentRequest } = useSimulation();
  const [missionName, setMissionName] = useState("");
  const [objective, setObjective] = useState("");

  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      className="absolute left-20 top-0 bottom-0 w-96 glass-panel border-r border-border p-6 overflow-y-auto"
      data-testid="ops-module"
    >
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-md bg-primary/20 flex items-center justify-center">
            <Target className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display text-xl text-primary uppercase tracking-wider">
              O.P.S.
            </h2>
            <p className="text-xs text-muted-foreground">Operations Planning System</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">
          STRATEGOS Mission Planner
        </Badge>
      </div>

      {/* Mission Planning Form */}
      <div className="space-y-4">
        <div>
          <label className="text-sm font-display text-muted-foreground mb-2 block">
            MISSION NAME
          </label>
          <Input
            placeholder="Operation Thunderbolt"
            value={missionName}
            onChange={(e) => setMissionName(e.target.value)}
            className="bg-muted/50 border-border font-mono"
            data-testid="mission-name-input"
          />
        </div>

        <div>
          <label className="text-sm font-display text-muted-foreground mb-2 block">
            OBJECTIVE
          </label>
          <Input
            placeholder="Neutralize hostile submarine"
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            className="bg-muted/50 border-border font-mono"
            data-testid="mission-objective-input"
          />
        </div>

        <Button
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
          data-testid="generate-plan-button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Generate Mission Plan
        </Button>
      </div>

      {/* Mission Cost Estimate */}
      <div className="mt-6 p-4 rounded-md bg-primary/10 border border-primary/30">
        <div className="flex items-center gap-2 mb-2">
          <DollarSign className="w-4 h-4 text-primary" />
          <span className="text-sm font-display text-primary">ESTIMATED COST</span>
        </div>
        <p className="text-2xl font-mono font-bold text-foreground">₹450M</p>
        <p className="text-xs text-muted-foreground mt-1">Includes fuel, munitions, and logistics</p>
      </div>

      {/* Active Missions */}
      <div className="mt-8">
        <h3 className="text-sm font-display text-muted-foreground mb-3">ACTIVE MISSIONS</h3>
        <div className="text-center py-8 text-muted-foreground text-sm">
          No active missions
        </div>
      </div>
    </motion.div>
  );
}
