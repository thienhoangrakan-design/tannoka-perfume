"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, FlaskConical, Sparkles } from "lucide-react";
import DynamicStorySculpture from "@/components/three/DynamicStorySculpture";
import SignatureCollection from "./SignatureCollection";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { id: "hero", num: "00", label: "Mở màn" },
  { id: "chapter-1", num: "01", label: "Tặng bình yên" },
  { id: "chapter-2", num: "02", label: "Nhận bản lĩnh" },
  { id: "chapter-3", num: "03", label: "Phòng Lab" },
];

export default function StoryScrollHomepage() {
  const storyContainerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [canvasOpacity, setCanvasOpacity] = useState<number>(1);
  const [showChapterRail, setShowChapterRail] = useState<boolean>(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      if (!storyContainerRef.current) return;

      ScrollTrigger.create({
        trigger: storyContainerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          scrollProgressRef.current = p;

          if (p < 0.22) setActiveChapter(0);
          else if (p < 0.52) setActiveChapter(1);
          else if (p < 0.78) setActiveChapter(2);
          else setActiveChapter(3);

          // Gently dim fixed 3D sculpture & hide chapter rail when entering Signature Collection
          if (p > 0.92) {
            setShowChapterRail(false);
            setCanvasOpacity(Math.max(0.14, 1 - (p - 0.92) / 0.08));
          } else {
            setShowChapterRail(true);
            setCanvasOpacity(1);
          }
        },
      });
    }, storyContainerRef);

    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative bg-[#0A0A0C]">
      {/* Fixed 3D Story Canvas Layer */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{ opacity: canvasOpacity }}
      >
        {/* Subtle artistic radial vignette */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(circle at 55% 50%, rgba(10,10,12,0) 24%, rgba(10,10,12,0.82) 86%)",
          }}
        />
        <DynamicStorySculpture scrollProgressRef={scrollProgressRef} />
      </div>

      {/* Right-Edge Chapter Navigation Rail (Desktop — hides cleanly outside Story chapters) */}
      <aside
        className={`fixed right-6 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-5 transition-opacity duration-500 xl:flex ${
          showChapterRail ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {CHAPTERS.map((ch, idx) => {
          const active = activeChapter === idx;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToChapter(ch.id)}
              className="group flex items-center gap-3 text-right cursor-pointer"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.2em] uppercase transition-all ${
                  active
                    ? "text-[#D4A373] opacity-100"
                    : "text-[#8E8B82] opacity-0 group-hover:opacity-100"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`font-mono text-[10px] transition-colors ${
                  active ? "text-[#F4EFE6]" : "text-[#8E8B82]/60"
                }`}
              >
                {ch.num}
              </span>
              <span
                className={`h-[1px] transition-all ${
                  active
                    ? "w-8 bg-[#D4A373]"
                    : "w-3 bg-white/20 group-hover:w-5 group-hover:bg-white/50"
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* 4 SCROLL STORY CHAPTERS */}
      <div ref={storyContainerRef} className="relative z-10">
        {/* HERO — MỞ MÀN */}
        <section
          id="hero"
          className="relative flex min-h-screen items-center px-8 pt-24 pb-16 lg:px-16"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4A373]/30 bg-[#131318]/75 px-4 py-1.5 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4A373] shadow-[0_0_8px_#D4A373]" />
                <span className="font-mono text-[10px] tracking-[0.26em] text-[#D4A373] uppercase">
                  Grenouille · Olfactory Studio &amp; Scent Lab
                </span>
              </div>

              <h1 className="mt-7 font-serif text-5xl font-light leading-[1.08] tracking-tight text-[#F4EFE6] md:text-7xl">
                Khi mùi hương trở thành{" "}
                <span className="italic text-[#D4A373]">một lời nhắn.</span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-relaxed text-[#F4EFE6]/75 lg:text-lg">
                Tại xưởng điều chế nhỏ bên Hồ Tây, chúng tôi tin rằng tặng ai đó
                một chai nước hoa là gửi cho họ một khoảng không gian để trở về —
                không cần quá nhiều lời, chỉ cần lưu lại trên cổ tay.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  href="/lab"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#D4A373] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#0A0A0C] uppercase transition-all hover:bg-[#e5b98b] hover:shadow-[0_0_32px_rgba(212,163,115,0.45)]"
                >
                  <FlaskConical className="h-4 w-4" />
                  Khám phá Phòng Lab
                </Link>
                <a
                  href="#collection"
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#131318]/70 px-7 py-3.5 text-xs font-medium tracking-[0.16em] text-[#F4EFE6] uppercase backdrop-blur-md transition-all hover:border-[#D4A373] hover:text-[#D4A373]"
                >
                  <Sparkles className="h-4 w-4 text-[#D4A373]" />
                  Bộ sưu tập có sẵn
                </a>
              </div>
            </div>
          </div>

          {/* Scroll Cue */}
          <div className="absolute bottom-9 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#8E8B82]">
            <span className="font-mono text-[10px] tracking-[0.28em] uppercase">
              Cuộn để lắng nghe câu chuyện
            </span>
            <ArrowDown className="h-4 w-4 animate-bounce text-[#D4A373]" />
          </div>
        </section>

        {/* CHƯƠNG I — TẶNG SỰ BÌNH YÊN */}
        <section
          id="chapter-1"
          className="relative flex min-h-screen items-center px-8 py-24 lg:px-16"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:col-start-1">
              <div className="rounded-2xl border border-white/[0.08] bg-[#131318]/72 p-8 backdrop-blur-xl lg:p-10">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#6B9080]">01</span>
                  <span className="h-[1px] w-10 bg-[#6B9080]/50" />
                  <span className="font-mono text-[10px] tracking-[0.26em] text-[#81B29A] uppercase">
                    Chương I · Trao Gửi
                  </span>
                </div>

                <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-[#F4EFE6] lg:text-5xl">
                  Tặng sự <span className="italic text-[#81B29A]">bình yên</span>
                </h2>

                <p className="mt-6 font-serif text-xl italic leading-relaxed text-[#F4EFE6]/90">
                  “Gửi một người hay thức khuya — thay cho lời chúc ngủ ngon, là
                  mùi của rừng thông sau mưa, trà đen ấm và hơi thở tĩnh lặng của
                  gỗ tuyết tùng.”
                </p>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
                  {[
                    { code: "Fg", label: "Lá Sung Xanh", color: "#6B9080" },
                    { code: "Bt", label: "Trà Đen Hun Khói", color: "#9C6644" },
                    { code: "Cd", label: "Gỗ Tuyết Tùng", color: "#8D5B4C" },
                  ].map((note) => (
                    <span
                      key={note.code}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A0A0C]/80 px-3 py-1 font-mono text-[11px] text-[#F4EFE6]/85"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: note.color }}
                      />
                      {note.code} · {note.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHƯƠNG II — NHẬN LẤY BẢN LĨNH */}
        <section
          id="chapter-2"
          className="relative flex min-h-screen items-center px-8 py-24 lg:px-16"
        >
          <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-2xl border border-white/[0.08] bg-[#131318]/72 p-8 backdrop-blur-xl lg:p-10">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[#D4A373]">02</span>
                  <span className="h-[1px] w-10 bg-[#B07D52]/60" />
                  <span className="font-mono text-[10px] tracking-[0.26em] text-[#D4A373] uppercase">
                    Chương II · Đón Nhận
                  </span>
                </div>

                <h2 className="mt-5 font-serif text-4xl font-light leading-tight text-[#F4EFE6] lg:text-5xl">
                  Nhận lấy <span className="italic text-[#D4A373]">bản lĩnh</span>
                </h2>

                <p className="mt-6 font-serif text-xl italic leading-relaxed text-[#F4EFE6]/90">
                  “Dành cho những ngày cần bước vào một căn phòng lớn — chút cay
                  nồng của tiêu hồng, vị sáng của cam Bergamot và sự vững chãi
                  của da thuộc.”
                </p>

                <div className="mt-7 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
                  {[
                    { code: "Pp", label: "Tiêu Hồng", color: "#E07A5F" },
                    { code: "Bg", label: "Cam Bergamot", color: "#F4D35E" },
                    { code: "Lt", label: "Da Thuộc Mềm", color: "#5C4033" },
                  ].map((note) => (
                    <span
                      key={note.code}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A0A0C]/80 px-3 py-1 font-mono text-[11px] text-[#F4EFE6]/85"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: note.color }}
                      />
                      {note.code} · {note.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CHƯƠNG III — TỰ VIẾT CÂU CHUYỆN CỦA BẠN */}
        <section
          id="chapter-3"
          className="relative flex min-h-screen items-center justify-center px-8 py-28 lg:px-16"
        >
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#D4A373]/30 bg-[#131318]/75 px-4 py-1.5 backdrop-blur-md">
              <span className="font-mono text-[10px] tracking-[0.28em] text-[#D4A373] uppercase">
                Chương III · Trạm Điều Chế Phân Tử
              </span>
            </div>

            <h2 className="mt-6 font-serif text-5xl font-light leading-tight text-[#F4EFE6] md:text-6xl">
              Tự viết câu chuyện{" "}
              <span className="italic text-[#D4A373]">của riêng bạn</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#F4EFE6]/80">
              Từ 15 nguyên tố tinh dầu nguyên bản, hãy tự tay ghép nối cấu trúc
              phân tử 3D, lắng nghe máy đọc vị mùi hương và khắc lời nhắn lên
              nhãn chai cùng mã QR giải mã dành tặng người thương.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/lab"
                className="group inline-flex items-center gap-3 rounded-full bg-[#D4A373] px-9 py-4 text-xs font-semibold tracking-[0.16em] text-[#0A0A0C] uppercase shadow-[0_0_40px_rgba(212,163,115,0.38)] transition-all hover:bg-[#e5b98b] hover:shadow-[0_0_55px_rgba(212,163,115,0.55)]"
              >
                <FlaskConical className="h-4 w-4" />
                Bước vào Phòng Thí Nghiệm (The Scent Lab)
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* SIGNATURE COLLECTION SECTION */}
      <SignatureCollection />
    </div>
  );
}
