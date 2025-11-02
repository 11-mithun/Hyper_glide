import { motion } from "framer-motion";
import { useSimulation, type ModuleType } from "@/context/SimulationContext";
import { Button } from "@/components/ui/button";
import { 
  Eye, 
  Target, 
  Truck, 
  Wrench, 
  ShoppingCart, 
  Shield, 
  Radar,
  Anchor,
  Plane,
  DollarSign
} from "lucide-react";
import { 
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const modules: Array<{ 
  id: ModuleType; 
  icon: typeof Eye; 
  label: string; 
  color: string;
  description: string;
}> = [
  { id: "STAR", icon: Eye, label: "S.T.A.R.", color: "text-accent", description: "Intelligence (ORACLE)" },
  { id: "OPS", icon: Target, label: "O.P.S.", color: "text-primary", description: "Planning (STRATEGOS)" },
  { id: "LOGI", icon: Truck, label: "L.O.G.I.", color: "text-[#FFB800]", description: "Logistics (QUARTERMASTER)" },
  { id: "ARES", icon: Wrench, label: "A.R.E.S.", color: "text-[#00FF88]", description: "Maintenance (HEPHAESTUS)" },
  { id: "GARUDA", icon: ShoppingCart, label: "G.A.R.U.D.A.", color: "text-[#9D4EDD]", description: "Procurement (ENVOY)" },
  { id: "CERBERUS", icon: Shield, label: "C.E.R.B.E.R.U.S.", color: "text-destructive", description: "Cyber/EW (GHOST)" },
  { id: "AEGIS", icon: Radar, label: "A.E.G.I.S.", color: "text-primary", description: "Air Defense (SENTINEL)" },
  { id: "TRIDENT", icon: Anchor, label: "T.R.I.D.E.N.T.", color: "text-[#0088FF]", description: "Naval Ops (POSEIDON)" },
  { id: "SKYNET", icon: Plane, label: "S.K.Y.N.E.T.", color: "text-[#00D9FF]", description: "Drone Swarm (VALKYRIE)" },
  { id: "FINANCE", icon: DollarSign, label: "FINANCE", color: "text-[#00FF88]", description: "Budget (LYCURGUS)" },
];

export function ModuleSidebar() {
  const { activeModule, setActiveModule } = useSimulation();

  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="glass-panel w-20 h-full border-r border-border flex flex-col items-center py-4 gap-2"
      data-testid="module-sidebar"
    >
      {/* Home Button */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={`w-14 h-14 rounded-md transition-all ${
              activeModule === "COMMAND_HQ" 
                ? "bg-primary/20 text-primary border border-primary/50" 
                : "text-muted-foreground hover:text-primary"
            }`}
            onClick={() => setActiveModule("COMMAND_HQ")}
            data-testid="module-button-COMMAND_HQ"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" 
              />
            </svg>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right" className="glass-panel">
          <p className="font-display text-xs">COMMAND HQ</p>
        </TooltipContent>
      </Tooltip>

      <div className="w-full h-px bg-border my-2" />

      {/* Module Buttons */}
      {modules.map((module, index) => (
        <Tooltip key={module.id}>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className={`w-14 h-14 rounded-md transition-all ${
                activeModule === module.id
                  ? "bg-primary/20 border border-primary/50"
                  : "hover:bg-muted/50"
              } ${module.color}`}
              onClick={() => setActiveModule(module.id)}
              data-testid={`module-button-${module.id}`}
            >
              <module.icon className="w-6 h-6" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right" className="glass-panel">
            <p className="font-display text-xs">{module.label}</p>
            <p className="text-xs text-muted-foreground">{module.description}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </motion.div>
  );
}
