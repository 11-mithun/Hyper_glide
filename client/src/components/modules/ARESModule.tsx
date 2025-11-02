import { motion } from "framer-motion";
import { Wrench, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSimulation } from "@/context/SimulationContext";

export function ARESModule() {
  const { simulationState } = useSimulation();

  const totalAssets = simulationState?.dynamicAssets?.length || 0;
  const operational = simulationState?.dynamicAssets?.filter(a => a.status === "Operational" || a.status === "Deployed").length || 0;
  const readiness = totalAssets > 0 ? Math.floor((operational / totalAssets) * 100) : 0;

  // Assets needing maintenance (low fuel or in maintenance status)
  const maintenanceOrders = simulationState?.maintenanceOrders || [];
  const urgentAssets = simulationState?.dynamicAssets?.filter(asset => 
    asset.status === "Maintenance" || asset.resource_levels.fuel < 10
  ).slice(0, 5) || [];

  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      className="absolute left-20 top-0 bottom-0 w-96 glass-panel border-r border-border p-6 overflow-y-auto"
      data-testid="ares-module"
    >
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-md bg-[#00FF88]/20 flex items-center justify-center">
            <Wrench className="w-5 h-5 text-[#00FF88]" />
          </div>
          <div>
            <h2 className="font-display text-xl text-[#00FF88] uppercase tracking-wider">A.R.E.S.</h2>
            <p className="text-xs text-muted-foreground">Asset Readiness & Engineering System</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">HEPHAESTUS Predictive Maintenance</Badge>
      </div>

      <div className="p-4 rounded-md bg-[#00FF88]/10 border border-[#00FF88]/30 mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-display text-[#00FF88]">FLEET READINESS</span>
          <span className="text-2xl font-mono font-bold text-foreground">{readiness}%</span>
        </div>
        <p className="text-xs text-muted-foreground">{operational.toLocaleString()} operational assets</p>
      </div>

      <div className="space-y-3">
        {urgentAssets.length > 0 ? (
          urgentAssets.map(asset => (
            <div key={asset.assetID} className="p-3 rounded-md bg-destructive/10 border border-destructive/30">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle className="w-4 h-4 text-destructive" />
                <span className="text-xs font-mono text-destructive">
                  {asset.status === "Maintenance" ? "IN MAINTENANCE" : "LOW FUEL"}
                </span>
              </div>
              <p className="text-sm text-foreground mb-1">{asset.type}</p>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Fuel Level:</span>
                <span className="text-foreground font-mono">{asset.resource_levels.fuel.toFixed(1)}%</span>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-muted-foreground text-sm py-4">All assets operational</p>
        )}
      </div>
    </motion.div>
  );
}
