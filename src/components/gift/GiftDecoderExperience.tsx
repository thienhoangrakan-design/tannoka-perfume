"use client";

import { useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FlaskConical, Sparkles } from "lucide-react";
import { getIngredient, LAYER_META, ScentLayer } from "@/data/ingredients";
import { BRAND_INFO, CONCENTRATIONS } from "@/data/signatureScents";
import { DecodedGiftFormula } from "@/lib/formulaCodec";
import { analyzeFormula } from "@/lib/scentEngine";
import DynamicMoleculeCanvas from "@/components/three/DynamicMoleculeCanvas";

interface GiftDecoderExperienceProps {
  formula: DecodedGiftFormula;
}

const LAYER_ORDER: ScentLayer[] = ["top", "heart", "base"];

export default function GiftDecoderExperience({
  formula,
}: GiftDecoderExperienceProps) {
  const analysis = useMemo(
    () => analyzeFormula(formula.items, formula.concentration),
    [formula.items, formula.concentration]
  );

  const concMeta = CONCENTRATIONS[formula.concentration];

  return (
    <div className="relative min-h-screen bg-[#0A0A0C] text-[#F4EFE6]">
      {/* Ambient top glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 20%, rgba(212,163,115,0.12) 0%, rgba(10,10,12,0) 58%)",
        }}
      />

      {/* Minimal ceremonial top bar */}
      <header className="relative z-10 flex items-center justify-between border-b border-white/[0.08] px-8 py-5 lg:px-14">
        <Link
          href="/"
          className="font-serif text-xl tracking-[0.3em] text-[#F4EFE6]"
        >
          {BRAND_INFO.name}
        </Link>
        <span className="font-mono text-[11px] tracking-[0.2em] text-[#D4A373] uppercase">
          Thiệp Giải Mã Mùi Hương · {formula.formulaCode}
        </span>
      </header>

      <main className="relative z-10 mx-auto max-w-[1280px] px-6 py-14 lg:px-12 lg:py-20">
        {/* Ceremonial Opening Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4A373]/30 bg-[#131318] px-4 py-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[#D4A373]" />
            <span className="font-mono text-[10px] tracking-[0.24em] text-[#D4A373] uppercase">
              Grenouille · Olfactory Studio · {formula.createdDate}
            </span>
          </div>

          <p className="mt-8 font-serif text-2xl font-light text-[#F4EFE6]/80 md:text-3xl">
            Một mùi hương được điều chế riêng dành cho{" "}
            <span className="italic text-[#D4A373]">{formula.recipient}</span>
          </p>

          <h1 className="mt-4 font-serif text-5xl font-light tracking-tight text-[#F4EFE6] md:text-7xl">
            {formula.scentName}
          </h1>

          {/* Personal Message Card */}
          <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#D4A373]/25 bg-[#131318]/80 px-8 py-6 backdrop-blur-md">
            <p className="font-serif text-2xl italic leading-relaxed text-[#F4EFE6]">
              “{formula.message}”
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4 font-mono text-[11px] text-[#8E8B82]">
              <span>Mã công thức: {formula.formulaCode}</span>
              <span>·</span>
              <span>{concMeta.label}</span>
              <span>·</span>
              <span>Lưu hương: {concMeta.longevity}</span>
            </div>
          </div>
        </motion.div>

        {/* Centerpiece: 3D Rotating Molecule of This Exact Formula */}
        <motion.section
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mt-14 h-[460px] w-full overflow-hidden rounded-3xl border border-white/[0.08] bg-[radial-gradient(circle_at_50%_50%,rgba(212,163,115,0.12)_0%,rgba(19,19,24,0.95)_70%)] lg:h-[520px]"
        >
          <DynamicMoleculeCanvas
            items={formula.items}
            concentration={formula.concentration}
            interactive
            showLabels
            enableBloom
          />

          <div className="pointer-events-none absolute top-5 left-6 rounded-full border border-white/10 bg-[#0A0A0C]/80 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#D4A373] uppercase backdrop-blur-md">
            Cấu trúc phân tử độc bản
          </div>
          <div className="pointer-events-none absolute bottom-5 right-6 rounded-full border border-white/10 bg-[#0A0A0C]/80 px-3.5 py-1.5 font-mono text-[10px] text-[#8E8B82] backdrop-blur-md">
            Chạm &amp; kéo để xoay khối phân tử 360°
          </div>
        </motion.section>

        {/* Full Olfactory Decoding Grid */}
        <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Story & Sensory Imagery */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-[#D4A373]/25 bg-[#131318] p-7">
              <span className="font-mono text-[10px] tracking-[0.24em] text-[#D4A373] uppercase">
                Giải mã ấn tượng mùi hương
              </span>
              <h2 className="mt-3 font-serif text-3xl font-light text-[#F4EFE6]">
                Mùi hương này kể điều gì?
              </h2>
              <p className="mt-4 font-serif text-xl italic leading-relaxed text-[#F4EFE6]/90">
                “{analysis.resemblesText}”
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {analysis.moodChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#D4A373]/30 bg-[#D4A373]/10 px-3.5 py-1 text-xs text-[#F4EFE6]"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <p className="mt-5 border-t border-white/[0.08] pt-5 text-sm leading-relaxed text-[#8E8B82]">
                {analysis.giftSuggestion}
              </p>
            </div>

            {/* Raw Ingredients Botanical Dictionary */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#131318] p-7">
              <span className="font-mono text-[10px] tracking-[0.24em] text-[#D4A373] uppercase">
                Ghi chép nguyên liệu thủ công
              </span>
              <div className="mt-4 space-y-3.5">
                {formula.items.map((item) => {
                  const ing = getIngredient(item.symbol);
                  return (
                    <div
                      key={item.symbol}
                      className="rounded-xl border border-white/[0.06] bg-[#0A0A0C]/70 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ backgroundColor: ing.color }}
                          />
                          <span className="font-mono text-xs font-semibold text-[#D4A373]">
                            {ing.symbol}
                          </span>
                          <span className="text-sm font-medium text-[#F4EFE6]">
                            {ing.name}
                          </span>
                          <span className="font-serif italic text-xs text-[#8E8B82]">
                            ({ing.botanical})
                          </span>
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#F4EFE6]">
                          {item.percent}%
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#8E8B82]">
                        {ing.note}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: 3-Layer Pyramid Breakdown */}
          <div className="lg:col-span-6">
            <div className="h-full rounded-2xl border border-white/[0.08] bg-[#131318] p-7 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[10px] tracking-[0.24em] text-[#D4A373] uppercase">
                  Kiến trúc 3 tầng hương
                </span>
                <h2 className="mt-3 font-serif text-3xl font-light text-[#F4EFE6]">
                  Hành trình tỏa hương trên da
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#8E8B82]">
                  Nhóm mùi chủ đạo:{" "}
                  <span className="text-[#F4EFE6]">
                    {analysis.dominantFamily}
                  </span>
                  {analysis.accentFamily && (
                    <>
                      {" "}
                      · Bổ trợ:{" "}
                      <span className="text-[#D4A373]">
                        {analysis.accentFamily}
                      </span>
                    </>
                  )}
                </p>

                <div className="mt-7 space-y-6">
                  {LAYER_ORDER.map((layerKey) => {
                    const layer = analysis.layers[layerKey];
                    const meta = LAYER_META[layerKey];
                    const barColor =
                      layerKey === "top"
                        ? "#F4D35E"
                        : layerKey === "heart"
                          ? "#D4A373"
                          : "#B07D52";

                    return (
                      <div
                        key={layerKey}
                        className="rounded-xl border border-white/[0.06] bg-[#0A0A0C]/65 p-5"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-medium text-[#F4EFE6]">
                              {meta.label}{" "}
                              <span className="font-mono text-[10px] text-[#8E8B82]">
                                · {meta.en}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#8E8B82]">
                              {meta.desc}
                            </p>
                          </div>
                          <span className="font-mono text-base font-semibold text-[#D4A373]">
                            {layer.totalPercent}%
                          </span>
                        </div>

                        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${layer.totalPercent}%`,
                              backgroundColor: barColor,
                            }}
                          />
                        </div>

                        {layer.notes.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-2">
                            {layer.notes.map(({ ingredient, percent }) => (
                              <span
                                key={ingredient.symbol}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#131318] px-3 py-1 font-mono text-[11px] text-[#F4EFE6]"
                              >
                                <span
                                  className="h-2 w-2 rounded-full"
                                  style={{ backgroundColor: ingredient.color }}
                                />
                                {ingredient.name} · {percent}%
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-white/[0.06] bg-[#0A0A0C]/80 p-4 text-xs leading-relaxed text-[#8E8B82]">
                Pha chế thủ công tại{" "}
                <span className="text-[#F4EFE6]">{BRAND_INFO.address}</span> ·
                Hotline{" "}
                <span className="font-mono text-[#D4A373]">
                  {BRAND_INFO.hotline}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Subtle CTA */}
        <div className="mt-16 flex flex-col items-center justify-center border-t border-white/[0.08] pt-12 text-center">
          <p className="font-serif italic text-lg text-[#8E8B82]">
            “Mỗi công thức là một bản ghi chép hóa học của những rung động riêng
            tư.”
          </p>
          <Link
            href="/lab"
            className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#D4A373]/50 bg-[#131318] px-6 py-3 text-xs font-medium tracking-[0.12em] text-[#F4EFE6] uppercase transition-all hover:border-[#D4A373] hover:bg-[#D4A373] hover:text-[#0A0A0C]"
          >
            <FlaskConical className="h-3.5 w-3.5" />
            Tự pha chế câu chuyện của riêng bạn tại Grenouille
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </main>
    </div>
  );
}
