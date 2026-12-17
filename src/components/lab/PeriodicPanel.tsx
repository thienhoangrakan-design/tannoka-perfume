"use client";

import { useState } from "react";
import { Scale, Sparkles, X } from "lucide-react";
import {
  getIngredient,
  INGREDIENTS,
  LAYER_META,
  ScentLayer,
} from "@/data/ingredients";
import { Concentration, CONCENTRATIONS } from "@/data/signatureScents";
import { useLabStore } from "@/store/useLabStore";
import PerfumerQuizModal from "./PerfumerQuizModal";

const LAYER_ORDER: ScentLayer[] = ["top", "heart", "base"];
const CONCENTRATION_ORDER: Concentration[] = ["EDT", "EDP", "Extrait"];

export default function PeriodicPanel() {
  const items = useLabStore((s) => s.items);
  const concentration = useLabStore((s) => s.concentration);
  const perfumerBanner = useLabStore((s) => s.perfumerBanner);
  const limitWarning = useLabStore((s) => s.limitWarning);
  const toggleIngredient = useLabStore((s) => s.toggleIngredient);
  const setPercent = useLabStore((s) => s.setPercent);
  const autoBalance = useLabStore((s) => s.autoBalance);
  const setConcentration = useLabStore((s) => s.setConcentration);
  const clearPerfumerBanner = useLabStore((s) => s.clearPerfumerBanner);

  const [quizOpen, setQuizOpen] = useState(false);

  const selectedMap = new Map(items.map((i) => [i.symbol, i.percent]));
  const totalPercent = items.reduce((sum, x) => sum + x.percent, 0);

  return (
    <aside className="flex h-full flex-col border-r border-white/[0.08] bg-[#0D0D11]">
      {/* Sticky Top Mode Bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-white/[0.08] bg-[#131318] px-5 py-3.5">
        <div>
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#D4A373] uppercase">
            01 · Bảng nguyên tố
          </span>
          <div className="mt-0.5 text-xs text-[#8E8B82]">
            Đã chọn{" "}
            <span className="font-mono text-[#F4EFE6]">{items.length}/5</span>{" "}
            nguyên liệu (tối thiểu 2)
          </div>
        </div>
        <button
          type="button"
          onClick={() => setQuizOpen(true)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/50 bg-[#D4A373]/12 px-3.5 py-1.5 text-[11px] font-medium text-[#F4EFE6] transition-all hover:bg-[#D4A373] hover:text-[#0A0A0C] cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Chủ quầy tư vấn
        </button>
      </div>

      {/* Scrollable Inner Area */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
        {/* Perfumer Consultation Banner (if loaded from Quiz or Signature) */}
        {perfumerBanner && (
          <div className="relative rounded-xl border border-[#D4A373]/35 bg-[#D4A373]/[0.08] p-3.5 pr-8 text-xs leading-relaxed text-[#F4EFE6]/90">
            <button
              type="button"
              onClick={clearPerfumerBanner}
              className="absolute top-2.5 right-2.5 text-[#8E8B82] hover:text-[#F4EFE6] cursor-pointer"
              aria-label="Ẩn ghi chú"
            >
              <X className="h-3.5 w-3.5" />
            </button>
            <div className="mb-1 font-mono text-[10px] tracking-[0.18em] text-[#D4A373] uppercase">
              Gợi ý từ chủ quầy Grenouille
            </div>
            {perfumerBanner}
          </div>
        )}

        {limitWarning && (
          <div className="rounded-lg border border-[#E07A5F]/40 bg-[#E07A5F]/10 px-3 py-2 text-[11px] text-[#E07A5F]">
            {limitWarning}
          </div>
        )}

        {/* Periodic Table of 15 Scent Elements grouped by Top / Heart / Base */}
        <div className="space-y-4">
          {LAYER_ORDER.map((layer) => {
            const meta = LAYER_META[layer];
            const layerIngredients = INGREDIENTS.filter(
              (ing) => ing.layer === layer
            );

            return (
              <div key={layer}>
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#D4A373] uppercase">
                      {meta.label}
                    </span>
                    <span className="font-mono text-[10px] text-[#8E8B82]/70">
                      · {meta.en}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {layerIngredients.map((ing) => {
                    const pct = selectedMap.get(ing.symbol);
                    const isSelected = pct !== undefined;

                    return (
                      <button
                        key={ing.symbol}
                        type="button"
                        onClick={() => toggleIngredient(ing.symbol)}
                        title={`${ing.name} (${ing.family} · Độ đậm ${ing.intensity}/10) — ${ing.note}`}
                        className={`group relative flex flex-col justify-between rounded-lg border p-2 text-left transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#D4A373] bg-[#19181D] shadow-[0_0_16px_rgba(212,163,115,0.2)]"
                            : "border-white/[0.08] bg-[#131318] hover:border-white/25 hover:bg-[#18181f]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[9px] text-[#8E8B82]">
                            {String(ing.atomicNumber).padStart(2, "0")}
                          </span>
                          <span
                            className="h-2 w-2 rounded-full transition-transform group-hover:scale-125"
                            style={{
                              backgroundColor: ing.color,
                              boxShadow: isSelected
                                ? `0 0 8px ${ing.color}`
                                : "none",
                            }}
                          />
                        </div>

                        <div className="my-1">
                          <div className="font-serif text-lg font-semibold leading-none text-[#F4EFE6]">
                            {ing.symbol}
                          </div>
                          <div className="mt-1 line-clamp-2 text-[9.5px] leading-tight text-[#8E8B82] group-hover:text-[#F4EFE6]/90">
                            {ing.name}
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/[0.06] pt-1">
                          <span className="font-mono text-[8px] text-[#8E8B82]">
                            I:{ing.intensity}
                          </span>
                          {isSelected ? (
                            <span className="font-mono text-[9px] font-semibold text-[#D4A373]">
                              {pct}%
                            </span>
                          ) : (
                            <span className="font-mono text-[8px] text-[#8E8B82]/50">
                              +
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Formula Sliders & Auto-Balance */}
        <div className="rounded-xl border border-white/[0.08] bg-[#131318] p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#D4A373] uppercase">
                Tỉ lệ pha chế (Tổng {totalPercent}%)
              </h3>
            </div>
            <button
              type="button"
              onClick={autoBalance}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/40 bg-[#0A0A0C] px-3 py-1 text-[10.5px] font-medium text-[#D4A373] transition-colors hover:bg-[#D4A373] hover:text-[#0A0A0C] cursor-pointer"
            >
              <Scale className="h-3 w-3" />
              Cân bằng tự động
            </button>
          </div>

          <div className="mt-4 space-y-3.5">
            {items.map((item) => {
              const ing = getIngredient(item.symbol);
              return (
                <div key={item.symbol} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor: ing.color,
                          boxShadow: `0 0 8px ${ing.color}88`,
                        }}
                      />
                      <span className="font-mono text-[11px] font-semibold text-[#D4A373]">
                        {ing.symbol}
                      </span>
                      <span className="truncate text-[#F4EFE6]">{ing.name}</span>
                      <span className="rounded bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] text-[#8E8B82]">
                        {LAYER_META[ing.layer].shortLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-xs font-semibold text-[#F4EFE6]">
                        {item.percent}%
                      </span>
                      {items.length > 2 && (
                        <button
                          type="button"
                          onClick={() => toggleIngredient(item.symbol)}
                          className="text-[#8E8B82]/70 hover:text-[#E07A5F] cursor-pointer"
                          title="Gỡ nguyên liệu này"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  <input
                    type="range"
                    min={5}
                    max={100 - 5 * (items.length - 1)}
                    value={item.percent}
                    onChange={(e) =>
                      setPercent(item.symbol, Number(e.target.value))
                    }
                    className="lab-slider w-full"
                    aria-label={`Tỉ lệ phần trăm ${ing.name}`}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Concentration Selector */}
        <div className="rounded-xl border border-white/[0.08] bg-[#131318] p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-mono text-[10px] tracking-[0.2em] text-[#D4A373] uppercase">
              Nồng độ tinh dầu
            </h3>
            <span className="font-mono text-[10px] text-[#8E8B82]">
              {CONCENTRATIONS[concentration].oilRatio}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2">
            {CONCENTRATION_ORDER.map((code) => {
              const meta = CONCENTRATIONS[code];
              const active = concentration === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setConcentration(code)}
                  className={`rounded-lg border px-2 py-2.5 text-center transition-all cursor-pointer ${
                    active
                      ? "border-[#D4A373] bg-[#D4A373]/15 text-[#F4EFE6]"
                      : "border-white/[0.08] bg-[#0A0A0C] text-[#8E8B82] hover:border-white/20 hover:text-[#F4EFE6]"
                  }`}
                >
                  <div className="font-mono text-xs font-semibold">{code}</div>
                  <div className="mt-0.5 text-[10px] opacity-80">
                    {code === "EDT"
                      ? "Nhẹ thoáng"
                      : code === "EDP"
                        ? "Cân bằng"
                        : "Đậm sâu"}
                  </div>
                </button>
              );
            })}
          </div>

          <p className="mt-2.5 text-[11px] leading-relaxed text-[#8E8B82]">
            {CONCENTRATIONS[concentration].shortDesc} Lưu hương dự kiến:{" "}
            <span className="font-mono text-[#F4EFE6]/90">
              {CONCENTRATIONS[concentration].longevity}
            </span>
            .
          </p>
        </div>
      </div>

      <PerfumerQuizModal open={quizOpen} onClose={() => setQuizOpen(false)} />
    </aside>
  );
}
