import Link from "next/link";
import type { Metadata } from "next";
import { decodeGiftFormula } from "@/lib/formulaCodec";
import GiftDecoderExperience from "@/components/gift/GiftDecoderExperience";

interface GiftPageProps {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({
  params,
}: GiftPageProps): Promise<Metadata> {
  const { code } = await params;
  const decoded = decodeGiftFormula(code);

  if (!decoded) {
    return {
      title: "Giải Mã Mùi Hương | GRENOUILLE",
    };
  }

  return {
    title: `${decoded.scentName} — Dành cho ${decoded.recipient} | GRENOUILLE`,
    description: decoded.message,
  };
}

export default async function GiftPage({ params }: GiftPageProps) {
  const { code } = await params;
  const decoded = decodeGiftFormula(code);

  if (!decoded) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0A0A0C] px-6 text-center text-[#F4EFE6]">
        <span className="font-mono text-[11px] tracking-[0.26em] text-[#D4A373] uppercase">
          Grenouille · Giải mã công thức
        </span>
        <h1 className="mt-4 font-serif text-4xl font-light">
          Không thể đọc mã công thức mùi hương này
        </h1>
        <p className="mt-3 max-w-md text-sm text-[#8E8B82]">
          Đường dẫn thiệp QR có thể bị thiếu ký tự hoặc đã thay đổi. Bạn có thể
          thử quét lại mã QR trên hộp quà hoặc tự điều chế một mùi hương mới tại
          Phòng Lab.
        </p>
        <div className="mt-8 flex items-center gap-4">
          <Link
            href="/"
            className="rounded-full border border-white/15 px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#F4EFE6] hover:border-[#D4A373]"
          >
            Về trang chủ
          </Link>
          <Link
            href="/lab"
            className="rounded-full bg-[#D4A373] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0C] hover:bg-[#e5b98b]"
          >
            Vào The Scent Lab
          </Link>
        </div>
      </div>
    );
  }

  return <GiftDecoderExperience formula={decoded} />;
}
