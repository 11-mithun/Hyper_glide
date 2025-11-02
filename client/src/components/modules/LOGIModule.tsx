import { motion } from "framer-motion";
import { Truck, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useSimulation } from "@/context/SimulationContext";

export function LOGIModule() {
  const { simulationState } = useSimulation();

  // Calculate bases with low fuel
  const lowFuelBases = simulationState?.airBases?.filter(base => 
    base.inventory.fuel < 30
  ) || [];

  const supplyRoutes = simulationState?.supplyRoutes || [];

  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      className="absolute left-20 top-0 bottom-0 w-96 glass-panel border-r border-border p-6 overflow-y-auto"
      data-testid="logi-module"
    >
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-md bg-[#FFB800]/20 flex items-center justify-center">
            <Truck className="w-5 h-5 text-[#FFB800]" />
          </div>
          <div>
            <h2 className="font-display text-xl text-[#FFB800] uppercase tracking-wider">L.O.G.I.</h2>
            <p className="text-xs text-muted-foreground">Logistics & Operations Grid Interface</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">QUARTERMASTER Supply Chain</Badge>
      </div>

      <div className="space-y-4">
        {lowFuelBases.length > 0 ? (
          lowFuelBases.slice(0, 3).map(base => {
            const daysRemaining = Math.floor(base.inventory.fuel / 4.2);
            return (
              <div key={base.baseID} className="p-4 rounded-md bg-[#FFB800]/10 border border-[#FFB800]/30">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle className="w-4 h-4 text-[#FFB800]" />
                  <span className="text-sm font-display text-[#FFB800]">CRITICAL ALERT</span>
                </div>
                <p className="text-sm text-foreground mb-2">{base.name} - Fuel shortage</p>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">Fuel Reserves</span>
                  <span className="text-foreground font-mono">{daysRemaining} days remaining</span>
                </div>
                <Progress value={base.inventory.fuel} className="h-2" />
              </div>
            );
          })
        ) : (
          <div className="p-4 rounded-md bg-[#00FF88]/10 border border-[#00FF88]/30">
            <p className="text-sm text-[#00FF88]">All bases adequately supplied</p>
          </div>
        )}

        <div className="p-4 rounded-md bg-muted/50 border border-border">
          <h3 className="text-sm font-display text-muted-foreground mb-3">SUPPLY ROUTES</h3>
          {supplyRoutes.length > 0 ? (
            <div className="space-y-2">
              {supplyRoutes.map(route => (
                <div key={route.routeID} className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{route.origin} → {route.destination}</span>
                  <Badge className={
                    route.status === "operational" ? "bg-[#00FF88] text-black text-xs" :
                    route.status === "disrupted" ? "bg-[#FFB800] text-black text-xs" :
                    "bg-destructive text-white text-xs"
                  }>
                    {route.status.toUpperCase()}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground text-sm py-4">No active routes</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
