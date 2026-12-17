"use client";

import dynamic from "next/dynamic";
import type { MoleculeCanvasProps } from "./MoleculeCanvas";

const MoleculeCanvas = dynamic(() => import("./MoleculeCanvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3">
      <div className="h-24 w-24 rounded-full border border-[#D4A373]/25 bg-[radial-gradient(circle,rgba(212,163,115,0.18)_0%,rgba(19,19,24,0)_70%)] animate-pulse" />
      <span className="font-mono text-[10px] tracking-[0.22em] text-[#8E8B82] uppercase">
        Khởi tạo phân tử 3D...
      </span>
    </div>
  ),
});

export default function DynamicMoleculeCanvas(props: MoleculeCanvasProps) {
  return <MoleculeCanvas {...props} />;
}
