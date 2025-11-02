import { useEffect, useRef } from "react";
import { useSimulation } from "@/context/SimulationContext";
import { motion } from "framer-motion";

export function MapCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { simulationState, setSelectedAssetID, activeModule } = useSimulation();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Clear canvas
    ctx.fillStyle = "#0A0E1A";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw India map outline (simplified)
    drawIndiaOutline(ctx, canvas.width, canvas.height);

    // Draw assets
    if (simulationState?.dynamicAssets) {
      drawAssets(ctx, simulationState.dynamicAssets, canvas.width, canvas.height, activeModule);
    }

    // Draw bases
    if (simulationState?.airBases) {
      drawBases(ctx, simulationState.airBases, canvas.width, canvas.height, "#00D9FF");
    }
    if (simulationState?.navalBases) {
      drawBases(ctx, simulationState.navalBases, canvas.width, canvas.height, "#0088FF");
    }

    // Draw threats
    if (activeModule === "STAR" && simulationState?.activeThreats) {
      drawThreats(ctx, simulationState.activeThreats, canvas.width, canvas.height);
    }

    // Draw supply routes
    if (activeModule === "LOGI" && simulationState?.supplyRoutes) {
      drawSupplyRoutes(ctx, simulationState.supplyRoutes, canvas.width, canvas.height);
    }

    // Draw jamming zones
    if (activeModule === "CERBERUS" && simulationState?.jammingZones) {
      drawJammingZones(ctx, simulationState.jammingZones, canvas.width, canvas.height);
    }

  }, [simulationState, activeModule]);

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas || !simulationState?.dynamicAssets) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Find clicked asset (simplified hit detection)
    const clickedAsset = simulationState.dynamicAssets.find(asset => {
      const { x: assetX, y: assetY } = latLonToCanvas(
        asset.currentLocation.lat,
        asset.currentLocation.lon,
        canvas.width,
        canvas.height
      );
      const distance = Math.sqrt((x - assetX) ** 2 + (y - assetY) ** 2);
      return distance < 10; // 10px click radius
    });

    if (clickedAsset) {
      setSelectedAssetID(clickedAsset.assetID);
    }
  };

  return (
    <motion.canvas
      ref={canvasRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full cursor-crosshair"
      onClick={handleCanvasClick}
      data-testid="map-canvas"
    />
  );
}

// Helper: Convert lat/lon to canvas coordinates (India bounds)
function latLonToCanvas(lat: number, lon: number, width: number, height: number) {
  // India approximate bounds: lat 8-37, lon 68-97
  const latMin = 8, latMax = 37;
  const lonMin = 68, lonMax = 97;
  
  const x = ((lon - lonMin) / (lonMax - lonMin)) * width;
  const y = height - ((lat - latMin) / (latMax - latMin)) * height; // Invert Y
  
  return { x, y };
}

// Draw India outline (simplified polygon)
function drawIndiaOutline(ctx: CanvasRenderingContext2D, width: number, height: number) {
  // Simplified India shape (major points)
  const points = [
    { lat: 35, lon: 74 }, // Kashmir
    { lat: 32, lon: 78 }, // Himachal
    { lat: 28, lon: 77 }, // Delhi
    { lat: 23, lon: 88 }, // West Bengal
    { lat: 22, lon: 88 }, // Odisha
    { lat: 15, lon: 80 }, // Andhra Pradesh
    { lat: 10, lon: 77 }, // Tamil Nadu
    { lat: 8, lon: 77 },  // Kerala
    { lat: 15, lon: 73 }, // Goa
    { lat: 20, lon: 72 }, // Maharashtra
    { lat: 23, lon: 69 }, // Gujarat
    { lat: 26, lon: 70 }, // Rajasthan
    { lat: 30, lon: 75 }, // Punjab
  ];

  ctx.strokeStyle = "rgba(0, 217, 255, 0.3)";
  ctx.lineWidth = 2;
  ctx.beginPath();

  points.forEach((point, i) => {
    const { x, y } = latLonToCanvas(point.lat, point.lon, width, height);
    if (i === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });

  ctx.closePath();
  ctx.stroke();

  // Fill with subtle gradient
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "rgba(0, 217, 255, 0.05)");
  gradient.addColorStop(1, "rgba(0, 217, 255, 0.02)");
  ctx.fillStyle = gradient;
  ctx.fill();
}

// Draw dynamic assets
function drawAssets(ctx: CanvasRenderingContext2D, assets: any[], width: number, height: number, activeModule: string) {
  assets.slice(0, 1000).forEach(asset => { // Limit rendering for performance
    const { x, y } = latLonToCanvas(asset.currentLocation.lat, asset.currentLocation.lon, width, height);

    // Color by status or module
    let color = "#00D9FF"; // Default cyan
    if (activeModule === "ARES") {
      // Color by health status
      switch (asset.status) {
        case "Operational": color = "#00FF88"; break;
        case "Maintenance": color = "#FFB800"; break;
        case "Damaged": color = "#FF4444"; break;
        default: color = "#6C757D";
      }
    } else if (asset.type.includes("Submarine")) {
      color = "#0088FF";
    } else if (asset.type.includes("Drone") || asset.type.includes("UAV")) {
      color = "#9D4EDD";
    }

    // Draw asset dot
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();

    // Add glow
    ctx.shadowBlur = 10;
    ctx.shadowColor = color;
    ctx.fill();
    ctx.shadowBlur = 0;
  });
}

// Draw bases
function drawBases(ctx: CanvasRenderingContext2D, bases: any[], width: number, height: number, color: string) {
  bases.forEach(base => {
    const { x, y } = latLonToCanvas(base.location.lat, base.location.lon, width, height);

    // Draw larger icon for base
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 8, 0, Math.PI * 2);
    ctx.stroke();

    // Inner fill
    ctx.fillStyle = color + "40"; // 25% opacity
    ctx.fill();
  });
}

// Draw threat vectors
function drawThreats(ctx: CanvasRenderingContext2D, threats: any[], width: number, height: number) {
  threats.forEach(threat => {
    const { x, y } = latLonToCanvas(threat.location.lat, threat.location.lon, width, height);

    // Pulsing red circle
    ctx.strokeStyle = "#FF4444";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.stroke();

    // Draw predicted path if available
    if (threat.predictedPath && threat.predictedPath.length > 0) {
      ctx.strokeStyle = "rgba(255, 68, 68, 0.5)";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(x, y);
      
      threat.predictedPath.forEach((point: any) => {
        const pathPoint = latLonToCanvas(point.lat, point.lon, width, height);
        ctx.lineTo(pathPoint.x, pathPoint.y);
      });
      
      ctx.stroke();
      ctx.setLineDash([]);
    }
  });
}

// Draw supply routes
function drawSupplyRoutes(ctx: CanvasRenderingContext2D, routes: any[], width: number, height: number) {
  // Routes would need from/to base locations - simplified here
  ctx.strokeStyle = "rgba(0, 255, 136, 0.5)";
  ctx.lineWidth = 2;
  // Would draw animated bezier curves between bases
}

// Draw jamming zones
function drawJammingZones(ctx: CanvasRenderingContext2D, zones: any[], width: number, height: number) {
  zones.forEach(zone => {
    const { x, y } = latLonToCanvas(zone.centerLocation.lat, zone.centerLocation.lon, width, height);

    // Large pulsing red circle
    ctx.fillStyle = "rgba(255, 68, 68, 0.2)";
    ctx.strokeStyle = "rgba(255, 68, 68, 0.8)";
    ctx.lineWidth = 2;
    
    // Radius scaled to km
    const radiusPx = (zone.radius / 50) * Math.min(width, height); // Approximate scaling
    
    ctx.beginPath();
    ctx.arc(x, y, radiusPx, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
}
