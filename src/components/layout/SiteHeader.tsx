"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FlaskConical, Sparkles } from "lucide-react";

interface SiteHeaderProps {
  compact?: boolean;
}

export default function SiteHeader({ compact = false }: SiteHeaderProps) {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Câu chuyện hương" },
    { href: "/#collection", label: "Bộ sưu tập chữ ký" },
    { href: "/lab", label: "The Scent Lab" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b border-white/[0.08] bg-[#0A0A0C]/75 backdrop-blur-xl transition-all ${
        compact ? "h-14" : "h-16"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-6 lg:px-10">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#D4A373]/40 bg-[#131318] transition-colors group-hover:border-[#D4A373]">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#F4EFE6] via-[#D4A373] to-[#B07D52] shadow-[0_0_12px_rgba(212,163,115,0.75)]" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-medium tracking-[0.26em] text-[#F4EFE6] leading-none">
              GRENOUILLE
            </span>
            <span className="mt-0.5 font-mono text-[9px] tracking-[0.22em] text-[#8E8B82] uppercase">
              Olfactory Studio · Hà Nội
            </span>
          </div>
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : link.href === "/lab"
                  ? pathname.startsWith("/lab")
                  : false;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-[0.14em] uppercase transition-colors ${
                  isActive
                    ? "text-[#D4A373]"
                    : "text-[#8E8B82] hover:text-[#F4EFE6]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Primary CTA */}
        <div className="flex items-center gap-4">
          <span className="hidden xl:inline-flex items-center gap-2 font-mono text-[11px] text-[#8E8B82]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#D4A373]" />
            09:00 – 18:00 · T2–T7
          </span>
          {pathname !== "/lab" ? (
            <Link
              href="/lab"
              className="inline-flex items-center gap-2 rounded-full border border-[#D4A373]/50 bg-[#D4A373]/10 px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#F4EFE6] uppercase transition-all hover:border-[#D4A373] hover:bg-[#D4A373] hover:text-[#0A0A0C]"
            >
              <FlaskConical className="h-3.5 w-3.5" />
              Vào Phòng Lab
            </Link>
          ) : (
            <Link
              href="/#collection"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#131318] px-4 py-1.5 text-xs tracking-[0.12em] text-[#F4EFE6] uppercase transition-colors hover:border-[#D4A373]/60 hover:text-[#D4A373]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D4A373]" />
              Tủ Mùi Chữ Ký
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
