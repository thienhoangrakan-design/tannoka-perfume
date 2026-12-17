"use client";

import { useMemo } from "react";
import { Rotate3d, Volume2, VolumeX } from "lucide-react";
import { CONCENTRATIONS } from "@/data/signatureScents";
import { generateFormulaCode } from "@/lib/formulaCodec";
import { useLabStore } from "@/store/useLabStore";
import DynamicMoleculeCanvas from "@/components/three/DynamicMoleculeCanvas";

export default function MoleculeStage() {
  const items = useLabStore((s) => s.items);
  const concentration = useLabStore((s) => s.concentration);
  const soundEnabled = useLabStore((s) => s.soundEnabled);
  const toggleSound = useLabStore((s) => s.toggleSound);

  const formulaCode = useMemo(
    () => generateFormulaCode(items, concentration),
    [items, concentration]
  );

  const concMeta = CONCENTRATIONS[concentration];

  return (
    <section className="relative flex h-full flex-col overflow-hidden bg-[radial-gradient(circle_at_50%_46%,rgba(212,163,115,0.1)_0%,rgba(10,10,12,0.98)_70%)] lab-grain">
      {/* Top Overlay HUD */}
      <div className="pointer-events-none absolute top-4 left-5 right-5 z-20 flex items-start justify-between gap-4">
        <div className="rounded-xl border border-white/[0.08] bg-[#0A0A0C]/75 px-3.5 py-2 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4A373] animate-pulse" />
            <span className="font-mono text-[10px] tracking-[0.22em] text-[#D4A373] uppercase">
              Phân tử trực tuyến · {formulaCode}
            </span>
          </div>
          <div className="mt-1 font-mono text-[11px] text-[#8E8B82]">
            {concMeta.label} · {concMeta.oilRatio}
          </div>
        </div>

        {/* Lab Glass Sound Toggle (default OFF) */}
        <button
          type="button"
          onClick={toggleSound}
          className={`pointer-events-auto inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] tracking-[0.14em] uppercase backdrop-blur-md transition-all cursor-pointer ${
            soundEnabled
              ? "border-[#D4A373] bg-[#D4A373]/18 text-[#F4EFE6]"
              : "border-white/12 bg-[#0A0A0C]/75 text-[#8E8B82] hover:border-white/30 hover:text-[#F4EFE6]"
          }`}
          title="Bật/tắt âm thanh thủy tinh phòng Lab (Web Audio API)"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#D4A373]" />
              Âm thanh Lab: Bật
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5" />
              Âm thanh Lab: Tắt
            </>
          )}
        </button>
      </div>

      {/* Interactive 3D Molecular Canvas */}
      <div className="flex-1 w-full">
        <DynamicMoleculeCanvas
          items={items}
          concentration={concentration}
          interactive
          showLabels
          enableBloom
        />
      </div>

      {/* Bottom Geometry & Controls Legend */}
      <div className="pointer-events-none absolute bottom-4 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0A0A0C]/75 px-4 py-2.5 backdrop-blur-md">
        <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] text-[#8E8B82]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full border border-[#F4EFE6]/70 bg-[#F4EFE6]/30" />
            Đầu: Cầu thủy tinh
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rotate-45 border border-[#D4A373]/80 bg-[#D4A373]/40" />
            Giữa: Đa diện 20 mặt
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 border border-[#B07D52] bg-[#B07D52]/60" />
            Cuối: Tinh thể bát diện
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#D4A373]/85">
          <Rotate3d className="h-3.5 w-3.5" />
          Kéo xoay 360° · Cuộn để zoom
        </span>
      </div>
    </section>
  );
}
