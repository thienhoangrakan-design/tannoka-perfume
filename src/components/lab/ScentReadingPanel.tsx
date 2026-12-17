"use client";

import { useMemo } from "react";
import {
  Gift,
  MessageSquareQuote,
  PackageCheck,
  Sparkles,
} from "lucide-react";
import { LAYER_META, ScentLayer } from "@/data/ingredients";
import { analyzeFormula } from "@/lib/scentEngine";
import { useLabStore } from "@/store/useLabStore";

const LAYER_ORDER: ScentLayer[] = ["top", "heart", "base"];

export default function ScentReadingPanel() {
  const items = useLabStore((s) => s.items);
  const concentration = useLabStore((s) => s.concentration);
  const setPackagingOpen = useLabStore((s) => s.setPackagingOpen);

  const analysis = useMemo(
    () => analyzeFormula(items, concentration),
    [items, concentration]
  );

  return (
    <aside className="flex h-full flex-col border-l border-white/[0.08] bg-[#0D0D11]">
      {/* Sticky Top Header */}
      <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#131318] px-5 py-3.5">
        <div>
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#D4A373] uppercase">
            03 · Bảng đọc vị mùi hương
          </span>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-[#F4EFE6]">
            <span>{analysis.dominantFamily}</span>
            {analysis.accentFamily && (
              <>
                <span className="text-[#8E8B82]">+</span>
                <span className="text-[#D4A373]">{analysis.accentFamily}</span>
              </>
            )}
          </div>
        </div>
        <div className="text-right font-mono">
          <div className="text-[10px] text-[#8E8B82]">Độ đậm</div>
          <div className="text-xs font-semibold text-[#D4A373]">
            {analysis.weightedIntensity}/10
          </div>
        </div>
      </div>

      {/* Scrollable Analysis Content */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {/* 1. 3-Layer Scent Pyramid */}
        <div className="rounded-xl border border-white/[0.08] bg-[#131318] p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#D4A373] uppercase">
              1. Tháp 3 tầng hương
            </h3>
            <span className="font-mono text-[10px] text-[#8E8B82]">
              Cân bằng {analysis.balanceScore}%
            </span>
          </div>

          <div className="mt-3.5 space-y-3">
            {LAYER_ORDER.map((layerKey) => {
              const layerData = analysis.layers[layerKey];
              const meta = LAYER_META[layerKey];
              const barColor =
                layerKey === "top"
                  ? "#F4D35E"
                  : layerKey === "heart"
                    ? "#D4A373"
                    : "#B07D52";

              return (
                <div key={layerKey} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#F4EFE6]">{meta.label}</span>
                    <span className="font-mono text-[11px] text-[#D4A373]">
                      {layerData.totalPercent}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${layerData.totalPercent}%`,
                        backgroundColor: barColor,
                      }}
                    />
                  </div>
                  <div className="text-[11px] text-[#8E8B82]">
                    {layerData.notes.length > 0 ? (
                      layerData.notes
                        .map((n) => `${n.ingredient.name} (${n.percent}%)`)
                        .join(" · ")
                    ) : (
                      <span className="italic opacity-60">
                        Chưa chọn nguyên liệu tầng này
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. What Does It Smell Like? */}
        <div className="rounded-xl border border-[#D4A373]/25 bg-[linear-gradient(155deg,rgba(212,163,115,0.1)_0%,rgba(19,19,24,0.95)_55%)] p-4">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#D4A373] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            2. Mùi này giống điều gì?
          </div>
          <p className="mt-2.5 font-serif text-lg italic leading-relaxed text-[#F4EFE6]">
            “{analysis.resemblesText}”
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-2.5">
            {analysis.familyWeights.slice(0, 3).map((fw, idx) => (
              <span
                key={fw.family}
                className="rounded-full border border-white/[0.08] bg-[#0A0A0C]/80 px-2.5 py-0.5 font-mono text-[10px] text-[#8E8B82]"
              >
                {idx === 0 ? "Chủ đạo: " : idx === 1 ? "Bổ trợ: " : ""}
                <span className="text-[#F4EFE6]">{fw.family}</span> ({fw.share}
                %)
              </span>
            ))}
          </div>
        </div>

        {/* 3. Evoked Feelings & Gifting Meaning */}
        <div className="rounded-xl border border-white/[0.08] bg-[#131318] p-4">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#D4A373] uppercase">
            <Gift className="h-3.5 w-3.5" />
            3. Cảm giác gợi lên &amp; Ý nghĩa trao tặng
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {analysis.moodChips.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-[#D4A373]/30 bg-[#D4A373]/10 px-3 py-1 text-[11px] text-[#F4EFE6]"
              >
                {chip}
              </span>
            ))}
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#8E8B82]">
            {analysis.giftSuggestion}
          </p>
        </div>

        {/* 4. Smart Perfumer Feedback */}
        <div className="rounded-xl border border-white/[0.08] bg-[#131318] p-4">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#D4A373] uppercase">
            <MessageSquareQuote className="h-3.5 w-3.5" />
            4. Ghi chú từ chủ quầy
          </div>
          <ul className="mt-2.5 space-y-2">
            {analysis.perfumerFeedback.map((tip, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs leading-relaxed text-[#F4EFE6]/85"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4A373]" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pinned Bottom CTA */}
      <div className="shrink-0 border-t border-white/[0.08] bg-[#131318] p-4">
        <button
          type="button"
          onClick={() => setPackagingOpen(true)}
          className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D4A373] px-5 py-3.5 text-xs font-semibold tracking-[0.15em] text-[#0A0A0C] uppercase shadow-[0_0_28px_rgba(212,163,115,0.3)] transition-all hover:bg-[#e5b98b] hover:shadow-[0_0_38px_rgba(212,163,115,0.48)] cursor-pointer"
        >
          <PackageCheck className="h-4 w-4" />
          Đóng gói &amp; Khắc nhãn chai
        </button>
      </div>
    </aside>
  );
}
