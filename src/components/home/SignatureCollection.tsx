"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, FlaskConical, ShoppingBag } from "lucide-react";
import { getIngredient } from "@/data/ingredients";
import { SIGNATURE_SCENTS, SignatureScent } from "@/data/signatureScents";
import DynamicMoleculeCanvas from "@/components/three/DynamicMoleculeCanvas";
import PackagingModal from "@/components/lab/PackagingModal";
import { useLabStore } from "@/store/useLabStore";

export default function SignatureCollection() {
  const router = useRouter();
  const loadFormula = useLabStore((s) => s.loadFormula);
  const [buyingScent, setBuyingScent] = useState<SignatureScent | null>(null);

  const handleOpenInLab = (scent: SignatureScent) => {
    loadFormula({
      items: scent.items,
      concentration: scent.concentration,
      scentName: scent.name,
      perfumerBanner: `Đang mở bản gốc "${scent.number} — ${scent.name}" từ Tủ mùi chữ ký. Bạn có thể tự do thay đổi nguyên tố hoặc gia giảm tỉ lệ theo cảm xúc riêng.`,
    });
    router.push("/lab");
  };

  return (
    <section
      id="collection"
      className="relative z-20 border-t border-white/[0.08] bg-[#0A0A0C] py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-8 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] tracking-[0.28em] text-[#D4A373] uppercase">
              Ready-to-Wear · Tủ mùi chữ ký
            </span>
            <h2 className="mt-4 font-serif text-4xl font-light tracking-tight text-[#F4EFE6] lg:text-6xl">
              Bốn sáng tạo sẵn có từ xưởng Tây Hồ
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8E8B82]">
            Mỗi sáng tạo là một công thức đã được ủ thử và cân chỉnh hàng trăm
            lần tại Grenouille. Bạn có thể đặt pha chế ngay, hoặc đưa thẳng vào{" "}
            <span className="text-[#F4EFE6]">The Scent Lab</span> để tinh chỉnh
            thêm dấu ấn riêng.
          </p>
        </div>

        {/* 4 Signature Cards Grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {SIGNATURE_SCENTS.map((scent) => (
            <article
              key={scent.id}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#131318] transition-all duration-300 hover:border-[#D4A373]/40 hover:-translate-y-0.5"
            >
              {/* Top: 3D Molecule Preview Stage */}
              <div className="relative h-72 w-full overflow-hidden border-b border-white/[0.06] bg-[radial-gradient(circle_at_50%_45%,rgba(212,163,115,0.1)_0%,rgba(10,10,12,0.9)_75%)]">
                <DynamicMoleculeCanvas
                  items={scent.items}
                  concentration={scent.concentration}
                  interactive={false}
                  showLabels={false}
                  enableBloom={false}
                  compact
                />

                {/* Top Left Number + Concentration Badge */}
                <div className="pointer-events-none absolute top-5 left-5 flex items-center gap-2.5">
                  <span className="rounded-full border border-white/12 bg-[#0A0A0C]/80 px-3 py-1 font-mono text-[11px] text-[#D4A373] backdrop-blur-md">
                    {scent.number}
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#0A0A0C]/80 px-3 py-1 font-mono text-[11px] text-[#F4EFE6]/85 backdrop-blur-md">
                    {scent.concentration}
                  </span>
                </div>

                {/* Bottom Formula Pills */}
                <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex flex-wrap gap-1.5">
                  {scent.items.map((item) => {
                    const ing = getIngredient(item.symbol);
                    return (
                      <span
                        key={item.symbol}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0A0A0C]/85 px-2.5 py-1 font-mono text-[10px] text-[#F4EFE6] backdrop-blur-md"
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: ing.color }}
                        />
                        {item.symbol} {item.percent}%
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Bottom: Story & Dual Actions */}
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <h3 className="font-serif text-3xl font-light text-[#F4EFE6]">
                    {scent.name}
                  </h3>
                  <p className="mt-1.5 font-serif italic text-base text-[#D4A373]">
                    “{scent.giftMeaning}”
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#8E8B82]">
                    {scent.story}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-6">
                  <button
                    type="button"
                    onClick={() => setBuyingScent(scent)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D4A373] px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#0A0A0C] uppercase transition-all hover:bg-[#e5b98b] hover:shadow-[0_0_24px_rgba(212,163,115,0.35)] cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Đặt mua ngay
                  </button>
                  <button
                    type="button"
                    onClick={() => handleOpenInLab(scent)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0A0A0C] px-5 py-2.5 text-xs font-medium tracking-[0.1em] text-[#F4EFE6] uppercase transition-colors hover:border-[#D4A373] hover:text-[#D4A373] cursor-pointer"
                  >
                    <FlaskConical className="h-3.5 w-3.5" />
                    Mở trong Lab để tinh chỉnh
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Direct Packaging Modal for "Đặt mua ngay" */}
      <PackagingModal
        open={Boolean(buyingScent)}
        onClose={() => setBuyingScent(null)}
        overrideFormula={
          buyingScent
            ? {
                items: buyingScent.items,
                concentration: buyingScent.concentration,
                scentName: buyingScent.name,
              }
            : null
        }
      />
    </section>
  );
}
