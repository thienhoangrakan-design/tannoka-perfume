"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PRELOADER_QUOTES } from "@/data/signatureScents";

type LoaderMode = "A" | "B";

const STORAGE_KEY = "grenouille_loader_mode";

// Persists across React StrictMode double-mount in dev, resets on every real page reload
let cachedModeForThisLoad: LoaderMode | null = null;
let cachedQuoteForThisLoad: string | null = null;

function resolveAlternatingMode(): { mode: LoaderMode; quote: string } {
  if (cachedModeForThisLoad && cachedQuoteForThisLoad) {
    return { mode: cachedModeForThisLoad, quote: cachedQuoteForThisLoad };
  }

  let nextMode: LoaderMode = "A";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    // Odd visits -> Mode A, Even visits -> Mode B
    const count = raw ? parseInt(raw, 10) : 0;
    const nextCount = Number.isFinite(count) ? count + 1 : 1;
    window.localStorage.setItem(STORAGE_KEY, String(nextCount));
    nextMode = nextCount % 2 === 1 ? "A" : "B";
  } catch {
    nextMode = "A";
  }

  const randomIndex = Math.floor(Math.random() * PRELOADER_QUOTES.length);
  cachedModeForThisLoad = nextMode;
  cachedQuoteForThisLoad = PRELOADER_QUOTES[randomIndex];

  return { mode: cachedModeForThisLoad, quote: cachedQuoteForThisLoad };
}

export default function AlternatingPreloader() {
  const [visible, setVisible] = useState(true);
  const [mode, setMode] = useState<LoaderMode | null>(null);
  const [quote, setQuote] = useState<string>("");

  useEffect(() => {
    const resolved = resolveAlternatingMode();
    setMode(resolved.mode);
    setQuote(resolved.quote);

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2250);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="grenouille-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0C] px-8 select-none"
          aria-label="Đang mở không gian Grenouille"
        >
          {/* Ambient radial glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(212,163,115,0.08) 0%, rgba(10,10,12,0) 58%)",
            }}
          />

          {mode === "A" && (
            <div className="relative flex flex-col items-center">
              {/* Minimalist Oil Drop & 3 Concentric Ripples SVG */}
              <div className="relative h-52 w-72 flex items-center justify-center">
                <svg
                  viewBox="0 0 280 200"
                  className="h-full w-full overflow-visible"
                  fill="none"
                >
                  <defs>
                    <radialGradient id="amberDrop" cx="40%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#F4EFE6" />
                      <stop offset="35%" stopColor="#D4A373" />
                      <stop offset="85%" stopColor="#B07D52" />
                      <stop offset="100%" stopColor="#7C502E" />
                    </radialGradient>
                    <linearGradient id="pipetteTip" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(244,239,230,0)" />
                      <stop offset="100%" stopColor="rgba(212,163,115,0.55)" />
                    </linearGradient>
                    <filter id="amberGlow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Delicate glass pipette stem */}
                  <line
                    x1="140"
                    y1="0"
                    x2="140"
                    y2="40"
                    stroke="url(#pipetteTip)"
                    strokeWidth="1.2"
                  />
                  <circle cx="140" cy="40" r="2.2" fill="#D4A373" opacity="0.6" />

                  {/* Calm oil surface horizon */}
                  <line
                    x1="56"
                    y1="148"
                    x2="224"
                    y2="148"
                    stroke="rgba(212,163,115,0.16)"
                    strokeWidth="0.75"
                  />

                  {/* Falling amber essential oil drop */}
                  <g className="animate-oil-drop" style={{ transformOrigin: "140px 128px" }}>
                    <path
                      d="M140 108 C140 108 150 123 150 130 C150 135.8 145.5 140 140 140 C134.5 140 130 135.8 130 130 C130 123 140 108 140 108 Z"
                      fill="url(#amberDrop)"
                      filter="url(#amberGlow)"
                    />
                    <ellipse
                      cx="137"
                      cy="128"
                      rx="2"
                      ry="3.5"
                      fill="#F4EFE6"
                      opacity="0.6"
                    />
                  </g>

                  {/* 3 Concentric Ripples on Surface Impact */}
                  <g style={{ transformOrigin: "140px 148px" }} className="animate-ripple-1">
                    <ellipse
                      cx="140"
                      cy="148"
                      rx="42"
                      ry="11"
                      stroke="#D4A373"
                      strokeWidth="1.2"
                    />
                  </g>
                  <g style={{ transformOrigin: "140px 148px" }} className="animate-ripple-2">
                    <ellipse
                      cx="140"
                      cy="148"
                      rx="64"
                      ry="16"
                      stroke="#D4A373"
                      strokeWidth="0.9"
                    />
                  </g>
                  <g style={{ transformOrigin: "140px 148px" }} className="animate-ripple-3">
                    <ellipse
                      cx="140"
                      cy="148"
                      rx="88"
                      ry="22"
                      stroke="#B07D52"
                      strokeWidth="0.7"
                    />
                  </g>
                </svg>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10, letterSpacing: "0.48em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "0.36em" }}
                transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 font-serif text-3xl font-light text-[#F4EFE6] uppercase"
              >
                GRENOUILLE
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ duration: 0.9, delay: 0.9 }}
                className="mt-2 font-mono text-[11px] tracking-[0.26em] text-[#D4A373] uppercase"
              >
                Olfactory Studio &amp; Scent Lab
              </motion.p>
            </div>
          )}

          {mode === "B" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: [0, 1, 1, 0.25], y: [12, 0, 0, -6] }}
              transition={{
                duration: 2.15,
                times: [0, 0.28, 0.78, 1],
                ease: "easeInOut",
              }}
              className="relative max-w-2xl text-center"
            >
              <div className="mb-6 flex items-center justify-center gap-3">
                <span className="h-[1px] w-10 bg-[#D4A373]/40" />
                <span className="font-mono text-[10px] tracking-[0.34em] text-[#D4A373] uppercase">
                  Grenouille · Hà Nội
                </span>
                <span className="h-[1px] w-10 bg-[#D4A373]/40" />
              </div>
              <p className="font-serif text-3xl md:text-4xl italic font-light leading-relaxed text-[#F4EFE6]">
                “{quote}”
              </p>
            </motion.div>
          )}

          {/* Subtle bottom corner mode tag & skip */}
          <div className="absolute bottom-8 flex items-center gap-6">
            {mode && (
              <span className="font-mono text-[10px] tracking-[0.22em] text-[#8E8B82]/60 uppercase">
                Chế độ {mode === "A" ? "I · Giọt tinh dầu" : "II · Tự sự hương"}
              </span>
            )}
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="font-mono text-[10px] tracking-[0.2em] text-[#8E8B82] uppercase transition-colors hover:text-[#D4A373] cursor-pointer"
            >
              Bỏ qua →
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
