import { motion } from "framer-motion";
import { Shield, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSimulation } from "@/context/SimulationContext";

export function CERBERUSModule() {
  const { simulationState } = useSimulation();

  const cyberAttacks = simulationState?.cyberAttacks?.filter(a => !a.mitigated) || [];
  const jammingZones = simulationState?.jammingZones || [];
  const decoys = simulationState?.decoyAssets || [];

  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      className="absolute left-20 top-0 bottom-0 w-96 glass-panel border-r border-border p-6 overflow-y-auto"
      data-testid="cerberus-module"
    >
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-md bg-destructive/20 flex items-center justify-center">
            <Shield className="w-5 h-5 text-destructive" />
          </div>
          <div>
            <h2 className="font-display text-xl text-destructive uppercase tracking-wider">C.E.R.B.E.R.U.S.</h2>
            <p className="text-xs text-muted-foreground">Cyber Electronic Response & Battle Environment</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">GHOST Cyber Warfare</Badge>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-md bg-destructive/10 border border-destructive/30">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-destructive" />
            <span className="text-sm font-display text-destructive">ACTIVE INTRUSIONS</span>
          </div>
          <p className="text-2xl font-mono font-bold text-foreground">{cyberAttacks.length}</p>
        </div>

        {cyberAttacks.slice(0, 3).map(attack => (
          <div key={attack.attackID} className="p-3 rounded-md bg-muted/50 border border-border">
            <div className="flex justify-between mb-1">
              <span className="text-xs font-mono text-muted-foreground">{attack.type.toUpperCase()}</span>
              <Badge variant={attack.severity === "high" ? "destructive" : "outline"} className="text-xs">
                {attack.severity}
              </Badge>
            </div>
            <p className="text-sm text-foreground">{attack.targetNode}</p>
          </div>
        ))}

        <div className="p-3 rounded-md bg-muted/50 border border-border">
          <p className="text-xs text-muted-foreground mb-1">Active Jamming Zones</p>
          <p className="text-xl font-mono font-bold text-foreground">{jammingZones.length}</p>
        </div>

        <div className="p-3 rounded-md bg-muted/50 border border-border">
          <p className="text-xs text-muted-foreground mb-1">Virtual Decoys Deployed</p>
          <p className="text-xl font-mono font-bold text-foreground">{decoys.length}</p>
        </div>

        <Button className="w-full bg-destructive hover:bg-destructive/90" data-testid="deploy-decoy-button">
          Deploy Virtual Decoys
        </Button>

        <Button variant="outline" className="w-full" data-testid="activate-jamming-button">
          Activate Jamming Zone
        </Button>
      </div>
    </motion.div>
  );
}
