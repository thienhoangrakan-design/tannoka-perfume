"use client";

import SiteHeader from "@/components/layout/SiteHeader";
import PeriodicPanel from "@/components/lab/PeriodicPanel";
import MoleculeStage from "@/components/lab/MoleculeStage";
import ScentReadingPanel from "@/components/lab/ScentReadingPanel";
import PackagingModal from "@/components/lab/PackagingModal";
import { useLabStore } from "@/store/useLabStore";

export default function ScentLabWorkspace() {
  const isPackagingOpen = useLabStore((s) => s.isPackagingOpen);
  const setPackagingOpen = useLabStore((s) => s.setPackagingOpen);

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0A0A0C] flex flex-col">
      <SiteHeader compact />

      {/* Desktop-first 3-column full-viewport station (32% / 38% / 30%) */}
      <main className="mt-14 flex flex-1 overflow-hidden">
        <div className="h-full w-full lg:w-[32%] shrink-0 overflow-hidden">
          <PeriodicPanel />
        </div>
        <div className="hidden h-full lg:block lg:w-[38%] shrink-0 overflow-hidden">
          <MoleculeStage />
        </div>
        <div className="hidden h-full lg:block lg:w-[30%] shrink-0 overflow-hidden">
          <ScentReadingPanel />
        </div>
      </main>

      <PackagingModal
        open={isPackagingOpen}
        onClose={() => setPackagingOpen(false)}
      />
    </div>
  );
}
