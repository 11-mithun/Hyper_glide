import { motion } from "framer-motion";
import { DollarSign, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSimulation } from "@/context/SimulationContext";

export function FINANCEModule() {
  const { simulationState } = useSimulation();

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 1_000_000_000).toFixed(2)}B`;
  };

  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      className="absolute left-20 top-0 bottom-0 w-96 glass-panel border-r border-border p-6 overflow-y-auto"
      data-testid="finance-module"
    >
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-md bg-[#00FF88]/20 flex items-center justify-center">
            <DollarSign className="w-5 h-5 text-[#00FF88]" />
          </div>
          <div>
            <h2 className="font-display text-xl text-[#00FF88] uppercase tracking-wider">FINANCE</h2>
            <p className="text-xs text-muted-foreground">Financial Operations & Budget Control</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">LYCURGUS Budget Manager</Badge>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-md bg-[#00FF88]/10 border border-[#00FF88]/30">
          <span className="text-sm font-display text-[#00FF88]">REMAINING BUDGET</span>
          <p className="text-3xl font-mono font-bold text-foreground mt-2">
            {simulationState?.budget?.remainingBudget 
              ? formatCurrency(simulationState.budget.remainingBudget)
              : "₹--B"}
          </p>
        </div>

        <div className="p-4 rounded-md bg-muted/50 border border-border">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-4 h-4 text-destructive" />
            <span className="text-sm font-display text-muted-foreground">BURN RATE</span>
          </div>
          <p className="text-xl font-mono font-bold text-foreground">
            {simulationState?.budget?.burnRate 
              ? `₹${(simulationState.budget.burnRate / 1000).toFixed(1)}K/min`
              : "₹--K/min"}
          </p>
        </div>

        <div className="p-4 rounded-md bg-muted/50 border border-border">
          <h3 className="text-sm font-display text-muted-foreground mb-3">RECENT TRANSACTIONS</h3>
          {simulationState?.recentTransactions && simulationState.recentTransactions.length > 0 ? (
            <div className="space-y-2">
              {simulationState.recentTransactions.slice(0, 5).map((txn) => (
                <div key={txn.transactionID} className="text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{txn.category}</span>
                    <span className="text-foreground font-mono">₹{(txn.amount / 1000).toFixed(1)}K</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground text-sm py-4">No recent transactions</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}
