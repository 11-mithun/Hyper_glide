import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function GARUDAModule() {
  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      className="absolute left-20 top-0 bottom-0 w-96 glass-panel border-r border-border p-6 overflow-y-auto"
      data-testid="garuda-module"
    >
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-md bg-[#9D4EDD]/20 flex items-center justify-center">
            <ShoppingCart className="w-5 h-5 text-[#9D4EDD]" />
          </div>
          <div>
            <h2 className="font-display text-xl text-[#9D4EDD] uppercase tracking-wider">G.A.R.U.D.A.</h2>
            <p className="text-xs text-muted-foreground">Global Acquisition & Resource Utilization</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">ENVOY Procurement</Badge>
      </div>

      <div className="space-y-4">
        <div className="p-4 rounded-md bg-muted/50 border border-border">
          <h3 className="text-sm font-display text-muted-foreground mb-3">PENDING REQUESTS</h3>
          <div className="text-center py-6 text-muted-foreground text-sm">
            No pending procurement requests
          </div>
        </div>

        <Button className="w-full bg-[#9D4EDD] hover:bg-[#9D4EDD]/90 text-white" data-testid="new-procurement-button">
          New Procurement Request
        </Button>
      </div>
    </motion.div>
  );
}
