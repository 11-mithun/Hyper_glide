import { motion } from "framer-motion";
import { useSimulation } from "@/context/SimulationContext";
import { Clock, DollarSign, Shield, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function StatusBar() {
  const { simulationState, isConnected } = useSimulation();

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 1_000_000_000).toFixed(2)}B`;
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getAlertLevelColor = (level: string) => {
    switch (level) {
      case "DEFCON 1": return "bg-destructive text-destructive-foreground";
      case "DEFCON 2": return "bg-[#FF6B00] text-white";
      case "DEFCON 3": return "bg-[#FFB800] text-black";
      case "DEFCON 4": return "bg-primary text-primary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass-panel h-16 px-6 flex items-center justify-between border-b border-border"
      data-testid="status-bar"
    >
      {/* Left: Title */}
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-display text-primary tracking-wider">
          IAF S.T.A.R. COMMAND
        </h1>
        <div className="h-4 w-px bg-border" />
        <span className="text-sm text-muted-foreground font-mono">
          PROJECT HYPERION 2.0
        </span>
      </div>

      {/* Center: Status Indicators */}
      <div className="flex items-center gap-6">
        {/* Simulation Time */}
        <div className="flex items-center gap-2" data-testid="sim-time">
          <Clock className="w-4 h-4 text-primary" />
          <span className="font-mono text-sm text-foreground">
            {simulationState?.simulationTime 
              ? formatTime(simulationState.simulationTime)
              : "--:--:--"}
          </span>
        </div>

        {/* Budget */}
        <div className="flex items-center gap-2" data-testid="budget-display">
          <DollarSign className="w-4 h-4 text-[#00FF88]" />
          <span className="font-mono text-sm text-foreground">
            {simulationState?.budget?.remainingBudget
              ? formatCurrency(simulationState.budget.remainingBudget)
              : "₹--B"}
          </span>
        </div>

        {/* Alert Level */}
        <div className="flex items-center gap-2" data-testid="alert-level">
          <Shield className="w-4 h-4 text-destructive" />
          <Badge 
            className={`${getAlertLevelColor(simulationState?.alertLevel || "DEFCON 5")} font-mono text-xs`}
            data-testid="alert-badge"
          >
            {simulationState?.alertLevel || "DEFCON 5"}
          </Badge>
        </div>

        {/* Active Missions */}
        <div className="flex items-center gap-2" data-testid="missions-count">
          <Activity className="w-4 h-4 text-accent" />
          <span className="font-mono text-sm text-foreground">
            {simulationState?.activeMissions?.length || 0} Missions
          </span>
        </div>
      </div>

      {/* Right: Connection Status */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2" data-testid="connection-status">
          <div 
            className={`w-2 h-2 rounded-full ${isConnected ? 'bg-[#00FF88] animate-pulse-glow' : 'bg-destructive'}`}
          />
          <span className="text-xs text-muted-foreground uppercase tracking-wide">
            {isConnected ? "LIVE" : "OFFLINE"}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
