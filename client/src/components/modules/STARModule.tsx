import { useState } from "react";
import { motion } from "framer-motion";
import { useSimulation } from "@/context/SimulationContext";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Send, Loader2, Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function STARModule() {
  const { sendAgentRequest, agentResponses } = useSimulation();
  const [query, setQuery] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [requestID, setRequestID] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!query.trim() || isProcessing) return;

    const id = crypto.randomUUID();
    setRequestID(id);
    setIsProcessing(true);

    try {
      await sendAgentRequest("ORACLE", query);
      // Wait for response (simplified - would use proper state management)
      setTimeout(() => {
        setIsProcessing(false);
      }, 2000);
    } catch (error) {
      console.error("Error querying ORACLE:", error);
      setIsProcessing(false);
    }
  };

  const response = requestID ? agentResponses.get(requestID) : null;

  return (
    <motion.div
      initial={{ x: -400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -400, opacity: 0 }}
      className="absolute left-20 top-0 bottom-0 w-96 glass-panel border-r border-border p-6 overflow-y-auto"
      data-testid="star-module"
    >
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-md bg-accent/20 flex items-center justify-center">
            <Eye className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h2 className="font-display text-xl text-accent uppercase tracking-wider">
              S.T.A.R.
            </h2>
            <p className="text-xs text-muted-foreground">Strategic Threat Analysis & Resource</p>
          </div>
        </div>
        <Badge variant="outline" className="text-xs">
          ORACLE Intelligence Agent
        </Badge>
      </div>

      {/* Query Input */}
      <div className="space-y-4">
        <div>
          <label className="text-sm font-display text-muted-foreground mb-2 block">
            INTEL QUERY
          </label>
          <Textarea
            placeholder="Ask ORACLE about threats, predictions, or strategic analysis..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-h-[120px] bg-muted/50 border-border font-mono text-sm"
            data-testid="oracle-query-input"
          />
        </div>

        <Button
          onClick={handleSubmit}
          disabled={!query.trim() || isProcessing}
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          data-testid="oracle-submit-button"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Query ORACLE
            </>
          )}
        </Button>
      </div>

      {/* Response Display */}
      {response && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 rounded-md bg-accent/10 border border-accent/30"
          data-testid="oracle-response"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs font-display text-accent">ORACLE ANALYSIS</span>
          </div>
          <p className="text-sm text-foreground leading-relaxed">
            {response.response}
          </p>
          {response.confidence && (
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Confidence:</span>
              <Badge variant="outline" className="text-xs">
                {(response.confidence * 100).toFixed(0)}%
              </Badge>
            </div>
          )}
        </motion.div>
      )}

      {/* Threat Highlights */}
      <div className="mt-8">
        <h3 className="text-sm font-display text-muted-foreground mb-3">ACTIVE THREATS</h3>
        <div className="space-y-2">
          <div className="p-3 rounded-md bg-destructive/10 border border-destructive/30">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-mono text-destructive">HIGH PRIORITY</span>
              <Badge className="bg-destructive text-destructive-foreground text-xs">CRITICAL</Badge>
            </div>
            <p className="text-sm text-foreground">Submarine activity detected: Bay of Bengal</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
