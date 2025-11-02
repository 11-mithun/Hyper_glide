import { motion, AnimatePresence } from "framer-motion";
import { useSimulation } from "@/context/SimulationContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, MapPin, Fuel, Target, Activity } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function AssetDetailPanel() {
  const { simulationState, selectedAssetID, setSelectedAssetID } = useSimulation();

  const selectedAsset = simulationState?.dynamicAssets?.find(
    a => a.assetID === selectedAssetID
  );

  if (!selectedAsset) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Operational": return "bg-[#00FF88] text-black";
      case "Maintenance": return "bg-[#FFB800] text-black";
      case "Damaged": return "bg-destructive text-destructive-foreground";
      case "Deployed": return "bg-primary text-primary-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="glass-panel w-96 h-full border-l border-border flex flex-col overflow-hidden"
        data-testid="asset-detail-panel"
      >
        {/* Header */}
        <div className="p-6 border-b border-border flex items-start justify-between">
          <div>
            <h2 className="font-display text-lg text-primary uppercase tracking-wider">
              Asset Details
            </h2>
            <p className="text-xs text-muted-foreground font-mono mt-1">
              ID: {selectedAsset.assetID.substring(0, 8)}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSelectedAssetID(null)}
            className="text-muted-foreground hover:text-foreground"
            data-testid="close-asset-panel"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Type & Status */}
          <div>
            <h3 className="text-sm font-display text-muted-foreground mb-2">TYPE</h3>
            <p className="text-lg font-semibold text-foreground">{selectedAsset.type}</p>
            <Badge className={`mt-2 ${getStatusColor(selectedAsset.status)}`}>
              {selectedAsset.status}
            </Badge>
          </div>

          {/* Location */}
          <div>
            <h3 className="text-sm font-display text-muted-foreground mb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              LOCATION
            </h3>
            <div className="space-y-1 font-mono text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lat:</span>
                <span className="text-foreground">{selectedAsset.currentLocation.lat.toFixed(6)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lon:</span>
                <span className="text-foreground">{selectedAsset.currentLocation.lon.toFixed(6)}</span>
              </div>
              {selectedAsset.currentLocation.alt_or_depth !== undefined && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    {selectedAsset.currentLocation.alt_or_depth >= 0 ? "Alt:" : "Depth:"}
                  </span>
                  <span className="text-foreground">
                    {Math.abs(selectedAsset.currentLocation.alt_or_depth).toFixed(0)}m
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-display text-muted-foreground mb-3 flex items-center gap-2">
              <Fuel className="w-4 h-4" />
              RESOURCES
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Fuel</span>
                  <span className="text-foreground font-mono">{selectedAsset.resource_levels.fuel}%</span>
                </div>
                <Progress value={selectedAsset.resource_levels.fuel} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Primary Munitions</span>
                  <span className="text-foreground font-mono">{selectedAsset.resource_levels.munitions_primary}</span>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Secondary Munitions</span>
                  <span className="text-foreground font-mono">{selectedAsset.resource_levels.munitions_secondary}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Operational Data */}
          <div>
            <h3 className="text-sm font-display text-muted-foreground mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              OPERATIONAL DATA
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Unit Cost:</span>
                <span className="text-foreground font-mono">₹{(selectedAsset.unitCost / 1_000_000).toFixed(1)}M</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Operating Cost:</span>
                <span className="text-foreground font-mono">₹{selectedAsset.costPerMinute_Operating.toFixed(0)}/min</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">MTBF:</span>
                <span className="text-foreground font-mono">{selectedAsset.meanTimeBetweenFailure}h</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Service:</span>
                <span className="text-foreground font-mono">
                  {new Date(selectedAsset.lastServiceDate).toLocaleDateString()}
                </span>
              </div>
              {selectedAsset.stealth_status && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Stealth:</span>
                  <Badge variant="outline" className="text-xs">
                    {selectedAsset.stealth_status.toUpperCase()}
                  </Badge>
                </div>
              )}
            </div>
          </div>

          {/* Mission Assignment */}
          {selectedAsset.missionID && (
            <div>
              <h3 className="text-sm font-display text-muted-foreground mb-2 flex items-center gap-2">
                <Target className="w-4 h-4" />
                MISSION
              </h3>
              <Badge className="bg-accent text-accent-foreground">
                {selectedAsset.missionID.substring(0, 12)}
              </Badge>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
