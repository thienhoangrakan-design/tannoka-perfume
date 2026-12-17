import Link from "next/link";
import { BRAND_INFO } from "@/data/signatureScents";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="relative z-20 border-t border-white/[0.08] bg-[#0A0A0C]">
      <div className="mx-auto max-w-[1440px] px-8 py-16 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="font-serif text-3xl font-light tracking-[0.3em] text-[#F4EFE6]">
              {BRAND_INFO.name}
            </div>
            <p className="mt-2 font-mono text-[11px] tracking-[0.24em] text-[#D4A373] uppercase">
              {BRAND_INFO.tagline}
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#8E8B82]">
              Xưởng điều chế nước hoa thủ công ven Hồ Tây, nơi mỗi công thức là
              một bức thư vô hình được viết bằng tinh dầu thiên nhiên và sự lắng
              nghe chân thành.
            </p>
            <div className="mt-6 rounded-xl border border-[#D4A373]/20 bg-[#131318] p-4 text-xs leading-relaxed text-[#F4EFE6]/85">
              {BRAND_INFO.officeHoursNotice}
            </div>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-mono text-[11px] tracking-[0.22em] text-[#D4A373] uppercase">
              Không gian &amp; Liên hệ
            </h3>
            <ul className="space-y-3.5 text-sm text-[#F4EFE6]/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A373]" />
                <span>{BRAND_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D4A373]" />
                <a
                  href={`tel:${BRAND_INFO.hotline.replace(/\s+/g, "")}`}
                  className="font-mono text-sm hover:text-[#D4A373] transition-colors"
                >
                  {BRAND_INFO.hotline}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#D4A373]" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="font-mono text-sm hover:text-[#D4A373] transition-colors"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 shrink-0 text-[#D4A373]" />
                <span>{BRAND_INFO.hours}</span>
              </li>
            </ul>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-[11px] tracking-[0.22em] text-[#D4A373] uppercase">
              Khám phá
            </h3>
            <ul className="space-y-3 text-sm text-[#8E8B82]">
              <li>
                <Link href="/" className="hover:text-[#F4EFE6] transition-colors">
                  Câu chuyện mùi hương
                </Link>
              </li>
              <li>
                <Link
                  href="/#collection"
                  className="hover:text-[#F4EFE6] transition-colors"
                >
                  Tủ mùi chữ ký (4 sáng tạo)
                </Link>
              </li>
              <li>
                <Link
                  href="/lab"
                  className="hover:text-[#D4A373] transition-colors text-[#F4EFE6]"
                >
                  The Scent Lab — Tự điều chế
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row">
          <p className="font-mono text-[11px] text-[#8E8B82]">
            © {new Date().getFullYear()} GRENOUILLE — Olfactory Studio &amp; Scent Lab.
          </p>
          <p className="font-serif italic text-sm text-[#8E8B82]">
            “Mùi hương là kiến trúc vô hình của cảm xúc.”
          </p>
        </div>
      </div>
    </footer>
  );
}
