import { StatusBar } from "@/components/StatusBar";
import { ModuleSidebar } from "@/components/ModuleSidebar";
import { AssetDetailPanel } from "@/components/AssetDetailPanel";
import { MapCanvas } from "@/components/MapCanvas";
import { useSimulation } from "@/context/SimulationContext";
import { STARModule } from "@/components/modules/STARModule";
import { OPSModule } from "@/components/modules/OPSModule";
import { LOGIModule } from "@/components/modules/LOGIModule";
import { ARESModule } from "@/components/modules/ARESModule";
import { GARUDAModule } from "@/components/modules/GARUDAModule";
import { CERBERUSModule } from "@/components/modules/CERBERUSModule";
import { AEGISModule } from "@/components/modules/AEGISModule";
import { TRIDENTModule } from "@/components/modules/TRIDENTModule";
import { SKYNETModule } from "@/components/modules/SKYNETModule";
import { FINANCEModule } from "@/components/modules/FINANCEModule";

export default function CommandHQ() {
  const { activeModule, selectedAssetID } = useSimulation();

  const renderActiveModule = () => {
    switch (activeModule) {
      case "STAR": return <STARModule />;
      case "OPS": return <OPSModule />;
      case "LOGI": return <LOGIModule />;
      case "ARES": return <ARESModule />;
      case "GARUDA": return <GARUDAModule />;
      case "CERBERUS": return <CERBERUSModule />;
      case "AEGIS": return <AEGISModule />;
      case "TRIDENT": return <TRIDENTModule />;
      case "SKYNET": return <SKYNETModule />;
      case "FINANCE": return <FINANCEModule />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-background">
      {/* Top Status Bar */}
      <StatusBar />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Navigation Sidebar */}
        <ModuleSidebar />

        {/* Center: Map */}
        <div className="flex-1 relative">
          <MapCanvas />
          
          {/* Module Overlay */}
          {renderActiveModule()}
        </div>

        {/* Right: Asset Detail Panel (conditional) */}
        {selectedAssetID && <AssetDetailPanel />}
      </div>
    </div>
  );
}
