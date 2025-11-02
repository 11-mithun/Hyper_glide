import { motion } from "framer-motion";
import { Anchor } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSimulation } from "@/context/SimulationContext";

export function TRIDENTModule() {
  const { simulationState } = useSimulation();

  const navalAssets = simulationState?.dynamicAssets?.filter(a => 
    a.type.includes("Destroyer") || a.type.includes("Submarine") || a.type.includes("Frigate")
  ) || [];

  const submarines = navalAssets.filter(a => a.type.includes("Submarine"));
  const stealthSubs = submarines.filter(a => a.stealth_status === "stealth");

  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      className="absolute left-20 top-0 bottom-0 w-96 glass-panel border-r border-border p-6 overflow-y-auto"
      data-testid="trident-module"
    >
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-md bg-[#0088FF]/20 flex items-center justify-center">
            <Anchor className="w-5 h-5 text-[#0088FF]" />
          </div>
          <div>
            <h2 className="font-display text-xl text-[#0088FF] uppercase tracking-wider">T.R.I.D.E.N.T.</h2>
            <p className="text-xs text-muted-foreground">Tactical Response & Integrated Defense</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">POSEIDON Naval Operations</Badge>
      </div>

      <div className="p-4 rounded-md bg-[#0088FF]/10 border border-[#0088FF]/30 mb-4">
        <span className="text-sm font-display text-[#0088FF]">SUBMARINE FLEET</span>
        <p className="text-2xl font-mono font-bold text-foreground mt-2">{submarines.length}</p>
        <p className="text-xs text-muted-foreground mt-1">{stealthSubs.length} stealth, {submarines.length - stealthSubs.length} patrol</p>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-display text-muted-foreground mb-2">NAVAL ASSETS</h3>
        {navalAssets.slice(0, 5).map(asset => (
          <div key={asset.assetID} className="p-3 rounded-md bg-muted/50 border border-border">
            <div className="flex justify-between mb-1">
              <span className="text-sm text-foreground">{asset.type}</span>
              <Badge variant={asset.status === "Operational" ? "outline" : "destructive"} className="text-xs">
                {asset.status}
              </Badge>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Depth:</span>
              <span className="text-foreground font-mono">{Math.abs(asset.currentLocation.alt_or_depth).toFixed(0)}m</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
