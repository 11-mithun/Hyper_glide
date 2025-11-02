import { motion } from "framer-motion";
import { Plane } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSimulation } from "@/context/SimulationContext";

export function SKYNETModule() {
  const { simulationState } = useSimulation();

  const drones = simulationState?.dynamicAssets?.filter(a => a.type.includes("Drone")) || [];
  const activeDrones = drones.filter(a => a.status === "Operational" || a.status === "Deployed");
  const swarms = Math.floor(activeDrones.length / 12); // Assume 12 drones per swarm

  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      className="absolute left-20 top-0 bottom-0 w-96 glass-panel border-r border-border p-6 overflow-y-auto"
      data-testid="skynet-module"
    >
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-md bg-[#00D9FF]/20 flex items-center justify-center">
            <Plane className="w-5 h-5 text-[#00D9FF]" />
          </div>
          <div>
            <h2 className="font-display text-xl text-[#00D9FF] uppercase tracking-wider">S.K.Y.N.E.T.</h2>
            <p className="text-xs text-muted-foreground">Strategic Knowledge & Yield Network</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">VALKYRIE Drone Swarm</Badge>
      </div>

      <div className="p-4 rounded-md bg-[#00D9FF]/10 border border-[#00D9FF]/30 mb-4">
        <span className="text-sm font-display text-[#00D9FF]">ACTIVE DRONES</span>
        <p className="text-2xl font-mono font-bold text-foreground mt-2">{activeDrones.length}</p>
        <p className="text-xs text-muted-foreground mt-1">{swarms} swarms deployed</p>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-display text-muted-foreground mb-2">DRONE FLEET</h3>
        {drones.slice(0, 5).map(drone => (
          <div key={drone.assetID} className="p-3 rounded-md bg-muted/50 border border-border">
            <div className="flex justify-between mb-1">
              <span className="text-sm text-foreground">{drone.type}</span>
              <Badge variant={drone.status === "Operational" ? "outline" : "destructive"} className="text-xs">
                {drone.status}
              </Badge>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Battery:</span>
              <span className="text-foreground font-mono">{drone.resource_levels.fuel.toFixed(0)}%</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
