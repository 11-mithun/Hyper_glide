import { motion } from "framer-motion";
import { Radar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSimulation } from "@/context/SimulationContext";

export function AEGISModule() {
  const { simulationState } = useSimulation();

  const airDefenseSystems = simulationState?.airDefenseSystems || [];
  const operational = airDefenseSystems.filter(s => s.status === "Operational").length;
  const coverage = operational > 0 ? Math.min(100, Math.floor((operational / airDefenseSystems.length) * 100)) : 0;

  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      className="absolute left-20 top-0 bottom-0 w-96 glass-panel border-r border-border p-6 overflow-y-auto"
      data-testid="aegis-module"
    >
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-md bg-primary/20 flex items-center justify-center">
            <Radar className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-display text-xl text-primary uppercase tracking-wider">A.E.G.I.S.</h2>
            <p className="text-xs text-muted-foreground">Air Defense Grid & Integrated Shielding</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">SENTINEL Air Defense</Badge>
      </div>

      <div className="p-4 rounded-md bg-primary/10 border border-primary/30 mb-4">
        <span className="text-sm font-display text-primary">SAM COVERAGE</span>
        <p className="text-2xl font-mono font-bold text-foreground mt-2">{coverage}%</p>
        <p className="text-xs text-muted-foreground mt-1">{operational} active batteries</p>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-display text-muted-foreground mb-2">DEFENSE SYSTEMS</h3>
        {airDefenseSystems.slice(0, 5).map(system => (
          <div key={system.systemID} className="p-3 rounded-md bg-muted/50 border border-border">
            <div className="flex justify-between mb-1">
              <span className="text-sm text-foreground">{system.name}</span>
              <Badge variant={system.status === "Operational" ? "outline" : "destructive"} className="text-xs">
                {system.status}
              </Badge>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">{system.type}</span>
              <span className="text-foreground font-mono">{system.interceptsAvailable} missiles</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
