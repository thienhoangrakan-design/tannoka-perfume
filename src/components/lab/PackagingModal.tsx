"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Package,
  QrCode,
  Sparkles,
  X,
} from "lucide-react";
import { getIngredient } from "@/data/ingredients";
import {
  BOTTLE_SIZES,
  BRAND_INFO,
  Concentration,
  CONCENTRATIONS,
  FormulaItem,
} from "@/data/signatureScents";
import {
  encodeGiftFormula,
  formatTodayVN,
  generateFormulaCode,
} from "@/lib/formulaCodec";
import { useLabStore } from "@/store/useLabStore";

interface PackagingModalProps {
  open: boolean;
  onClose: () => void;
  overrideFormula?: {
    items: FormulaItem[];
    concentration: Concentration;
    scentName: string;
  } | null;
}

const TIME_SLOTS = [
  "09:00 – 10:30",
  "10:30 – 12:00",
  "13:30 – 15:00",
  "15:00 – 16:30",
  "16:30 – 18:00",
];

function getNextWorkingDates(count = 10): Array<{ value: string; label: string }> {
  const days = ["CN", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7"];
  const list: Array<{ value: string; label: string }> = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);

  let offset = 1;
  while (list.length < count) {
    const candidate = new Date(d);
    candidate.setDate(d.getDate() + offset);
    offset += 1;
    // Monday (1) to Saturday (6) only — exclude Sunday (0)
    if (candidate.getDay() === 0) continue;
    const dd = String(candidate.getDate()).padStart(2, "0");
    const mm = String(candidate.getMonth() + 1).padStart(2, "0");
    const yyyy = candidate.getFullYear();
    list.push({
      value: `${yyyy}-${mm}-${dd}`,
      label: `${days[candidate.getDay()]}, ${dd}/${mm}`,
    });
  }
  return list;
}

export default function PackagingModal({
  open,
  onClose,
  overrideFormula = null,
}: PackagingModalProps) {
  const storeItems = useLabStore((s) => s.items);
  const storeConcentration = useLabStore((s) => s.concentration);
  const labelData = useLabStore((s) => s.labelData);
  const updateLabelData = useLabStore((s) => s.updateLabelData);

  const items = overrideFormula ? overrideFormula.items : storeItems;
  const concentration = overrideFormula
    ? overrideFormula.concentration
    : storeConcentration;

  const [localScentName, setLocalScentName] = useState<string | null>(null);
  const effectiveScentName =
    localScentName !== null
      ? localScentName
      : overrideFormula
        ? overrideFormula.scentName
        : labelData.scentName;

  const [activeTab, setActiveTab] = useState<"delivery" | "appointment">(
    "delivery"
  );
  const [copied, setCopied] = useState(false);

  // Delivery form state
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [orderNote, setOrderNote] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  // Appointment form state
  const workingDates = useMemo(() => getNextWorkingDates(10), []);
  const [apptDate, setApptDate] = useState(workingDates[0]?.value ?? "");
  const [apptSlot, setApptSlot] = useState(TIME_SLOTS[1]);

  // Confirmed submission state
  const [submittedMode, setSubmittedMode] = useState<
    null | "delivery" | "appointment"
  >(null);

  const createdDate = useMemo(() => formatTodayVN(), []);
  const formulaCode = useMemo(
    () => generateFormulaCode(items, concentration),
    [items, concentration]
  );

  const selectedSizeObj =
    BOTTLE_SIZES.find((s) => s.ml === labelData.bottleSize) ?? BOTTLE_SIZES[1];

  // Weighted liquid tint color for the live bottle preview
  const liquidTint = useMemo(() => {
    if (items.length === 0) return "#D4A373";
    const dominant = [...items].sort((a, b) => b.percent - a.percent)[0];
    return getIngredient(dominant.symbol).color;
  }, [items]);

  const encodedGiftCode = useMemo(
    () =>
      encodeGiftFormula({
        scentName: effectiveScentName || "Bản Pha Chế Riêng",
        recipient: labelData.recipient || "Người Trân Quý",
        message:
          labelData.message ||
          "Một mùi hương được lưu giữ dành riêng cho những ngày thật bình yên.",
        concentration,
        items,
        formulaCode,
        createdDate,
      }),
    [
      effectiveScentName,
      labelData.recipient,
      labelData.message,
      concentration,
      items,
      formulaCode,
      createdDate,
    ]
  );

  const giftPath = `/gift/${encodedGiftCode}`;
  const fullGiftUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}${giftPath}`
      : `https://grenouille.vn${giftPath}`;

  const handleCopyLink = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(fullGiftUrl).catch(() => {});
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleScentNameChange = (val: string) => {
    if (overrideFormula) {
      setLocalScentName(val);
    } else {
      updateLabelData({ scentName: val });
    }
  };

  const handleDeliverySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError("Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng.");
      return;
    }
    setFormError(null);
    setSubmittedMode("delivery");
  };

  const handleAppointmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !apptDate || !apptSlot) {
      setFormError("Vui lòng điền Họ tên, Số điện thoại và chọn ngày giờ trải nghiệm.");
      return;
    }
    setFormError(null);
    setSubmittedMode("appointment");
  };

  const handleClose = () => {
    setSubmittedMode(null);
    setFormError(null);
    setLocalScentName(null);
    onClose();
  };

  const chosenDateLabel =
    workingDates.find((d) => d.value === apptDate)?.label ?? apptDate;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="packaging-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 lg:p-8 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-[1160px] flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0E0E12] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#131318] px-6 py-4">
              <div className="flex items-center gap-3">
                <Sparkles className="h-4 w-4 text-[#D4A373]" />
                <div>
                  <h2 className="font-serif text-xl text-[#F4EFE6]">
                    Đóng gói, Khắc nhãn &amp; Lưu trữ Công thức
                  </h2>
                  <p className="font-mono text-[11px] text-[#8E8B82]">
                    Mã công thức{" "}
                    <span className="text-[#D4A373]">{formulaCode}</span> ·{" "}
                    {CONCENTRATIONS[concentration].label} · {createdDate}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#8E8B82] transition-colors hover:border-[#D4A373]/50 hover:text-[#F4EFE6] cursor-pointer"
                aria-label="Đóng cửa sổ"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-12">
              {/* LEFT SIDE: Live Custom Apothecary Bottle Preview + QR Card */}
              <div className="flex flex-col items-center justify-between border-b border-white/[0.08] bg-[radial-gradient(circle_at_50%_25%,rgba(212,163,115,0.12)_0%,rgba(10,10,12,0.95)_68%)] p-6 lg:col-span-5 lg:border-b-0 lg:border-r">
                <div className="w-full text-center">
                  <span className="font-mono text-[10px] tracking-[0.26em] text-[#D4A373] uppercase">
                    Xem trước nhãn chai thủ công
                  </span>
                </div>

                {/* Minimalist Lab Bottle Visualization */}
                <div className="relative my-6 flex flex-col items-center">
                  {/* Metallic cap */}
                  <div className="h-10 w-11 rounded-t-md border border-white/15 bg-gradient-to-r from-[#1c1c22] via-[#34343f] to-[#17171c] shadow-inner" />
                  {/* Neck collar */}
                  <div className="h-3 w-14 border-x border-white/15 bg-gradient-to-r from-[#8c643f] via-[#D4A373] to-[#7c5332]" />
                  {/* Bottle glass body */}
                  <div className="relative flex h-[310px] w-[212px] flex-col items-center justify-center overflow-hidden rounded-t-[26px] rounded-b-xl border border-white/15 bg-gradient-to-b from-[#1a1a20]/90 via-[#121216]/95 to-[#0a0a0d] shadow-[0_30px_70px_rgba(0,0,0,0.75)]">
                    {/* Liquid level inside glass */}
                    <div
                      className="pointer-events-none absolute inset-x-1.5 bottom-1.5 top-10 rounded-t-[18px] rounded-b-lg opacity-25 transition-colors duration-500"
                      style={{
                        background: `linear-gradient(180deg, ${liquidTint}33 0%, ${liquidTint}AA 100%)`,
                      }}
                    />
                    {/* Glass specular highlight lines */}
                    <div className="pointer-events-none absolute inset-y-4 left-3 w-2 rounded-full bg-gradient-to-b from-white/25 via-white/5 to-transparent blur-[1px]" />
                    <div className="pointer-events-none absolute inset-y-6 right-2.5 w-1 rounded-full bg-gradient-to-b from-white/15 to-transparent" />

                    {/* Ivory Apothecary Paper Label */}
                    <div className="relative z-10 flex w-[176px] flex-col justify-between rounded-[3px] border border-[#d6ccbc] bg-[#F4EFE6] px-3.5 py-4 text-[#141418] shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                      <div className="flex items-center justify-between border-b border-[#141418]/15 pb-1.5">
                        <span className="font-serif text-[10px] font-semibold tracking-[0.26em] text-[#141418]">
                          GRENOUILLE
                        </span>
                        <span className="font-mono text-[8px] font-medium text-[#7A5434]">
                          {labelData.bottleSize}ML
                        </span>
                      </div>

                      <div className="my-3 text-center">
                        <p className="font-mono text-[8px] tracking-[0.18em] text-[#6d6a62] uppercase">
                          {CONCENTRATIONS[concentration].code} · TÂY HỒ
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-semibold leading-tight text-[#141418] break-words">
                          {effectiveScentName.trim() || "Tháng Mười Một"}
                        </h3>
                        <p className="mt-1.5 text-[10px] font-medium text-[#7A5434]">
                          {labelData.recipient.trim() || "Cho Minh Anh"}
                        </p>
                      </div>

                      <div className="border-y border-dashed border-[#141418]/20 py-2 text-center">
                        <p className="font-serif italic text-[11px] leading-snug text-[#2d2b28] break-words">
                          “{labelData.message.trim() || "Chúc cậu luôn bình yên"}”
                        </p>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between font-mono text-[8px] text-[#5e5b54]">
                        <span>{formulaCode}</span>
                        <span>{createdDate}</span>
                      </div>
                    </div>

                    {/* Thick glass base */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-white/15 to-transparent" />
                  </div>
                </div>

                {/* Live QR Gift Card Preview */}
                <div className="w-full rounded-xl border border-white/[0.08] bg-[#131318]/90 p-4">
                  <div className="flex items-center gap-4">
                    <div className="shrink-0 rounded-lg bg-[#F4EFE6] p-2">
                      <QRCodeSVG
                        value={fullGiftUrl}
                        size={76}
                        bgColor="#F4EFE6"
                        fgColor="#0A0A0C"
                        level="M"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 text-[#D4A373]">
                        <QrCode className="h-3.5 w-3.5" />
                        <span className="font-mono text-[10px] tracking-[0.18em] uppercase">
                          Thiệp QR Giải Mã Mùi Hương
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#8E8B82]">
                        Mã QR được in kèm hộp quà để người nhận quét và mở khối
                        phân tử 3D cùng lời nhắn của riêng bạn.
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        <Link
                          href={giftPath}
                          target="_blank"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#D4A373]/50 bg-[#D4A373]/10 px-3 py-1 text-[11px] text-[#F4EFE6] transition-colors hover:bg-[#D4A373] hover:text-[#0A0A0C]"
                        >
                          Xem thử trang Thiệp QR người nhận sẽ thấy
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT SIDE: Personalization Inputs + Order / Booking Tabs */}
              <div className="p-6 lg:col-span-7 lg:p-7">
                {submittedMode ? (
                  /* CONFIRMATION: Complete Formula Certificate + Gift QR */
                  <div className="space-y-6">
                    <div className="flex items-start gap-3.5 rounded-xl border border-[#6B9080]/40 bg-[#6B9080]/10 p-4">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#81B29A]" />
                      <div>
                        <h3 className="font-serif text-xl text-[#F4EFE6]">
                          {submittedMode === "delivery"
                            ? "Đã tiếp nhận yêu cầu pha chế thủ công"
                            : "Đã ghi nhận lịch hẹn tại quầy Grenouille"}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#F4EFE6]/80">
                          {BRAND_INFO.officeHoursNotice}
                        </p>
                      </div>
                    </div>

                    {/* Complete Formula Certificate */}
                    <div className="rounded-xl border border-[#D4A373]/30 bg-[#131318] p-5">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                        <div>
                          <span className="font-mono text-[10px] tracking-[0.22em] text-[#D4A373] uppercase">
                            Thẻ Công Thức Hoàn Chỉnh
                          </span>
                          <h4 className="mt-1 font-serif text-2xl text-[#F4EFE6]">
                            {effectiveScentName || "Bản Pha Chế Riêng"}
                          </h4>
                          <p className="mt-0.5 text-xs text-[#8E8B82]">
                            Chủ nhân / Dành tặng:{" "}
                            <span className="text-[#F4EFE6]">
                              {labelData.recipient || "Người Trân Quý"}
                            </span>
                          </p>
                        </div>
                        <div className="text-right font-mono">
                          <div className="text-sm font-semibold text-[#D4A373]">
                            {formulaCode}
                          </div>
                          <div className="text-[11px] text-[#8E8B82]">
                            {concentration} · {selectedSizeObj.label}
                          </div>
                        </div>
                      </div>

                      {/* Ingredients summary */}
                      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {items.map((item) => {
                          const ing = getIngredient(item.symbol);
                          return (
                            <div
                              key={item.symbol}
                              className="flex items-center justify-between rounded-lg border border-white/[0.06] bg-[#0A0A0C] px-3 py-2"
                            >
                              <div className="flex items-center gap-2 min-w-0">
                                <span
                                  className="h-2 w-2 shrink-0 rounded-full"
                                  style={{ backgroundColor: ing.color }}
                                />
                                <span className="truncate text-xs text-[#F4EFE6]">
                                  {ing.name}
                                </span>
                              </div>
                              <span className="ml-2 font-mono text-xs text-[#D4A373]">
                                {item.percent}%
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Guest / Booking details */}
                      <div className="mt-4 grid grid-cols-1 gap-2 rounded-lg bg-[#0A0A0C]/70 p-3.5 text-xs text-[#8E8B82] sm:grid-cols-2">
                        <div>
                          Khách hàng:{" "}
                          <span className="text-[#F4EFE6]">{customerName}</span>
                        </div>
                        <div>
                          Điện thoại:{" "}
                          <span className="font-mono text-[#F4EFE6]">
                            {phone}
                          </span>
                        </div>
                        {submittedMode === "delivery" ? (
                          <div className="sm:col-span-2">
                            Địa chỉ giao:{" "}
                            <span className="text-[#F4EFE6]">{address}</span>
                          </div>
                        ) : (
                          <>
                            <div>
                              Lịch hẹn:{" "}
                              <span className="text-[#D4A373]">
                                {chosenDateLabel} · {apptSlot}
                              </span>
                            </div>
                            <div>
                              Địa điểm:{" "}
                              <span className="text-[#F4EFE6]">
                                {BRAND_INFO.address}
                              </span>
                            </div>
                          </>
                        )}
                      </div>

                      {/* QR + Share actions */}
                      <div className="mt-5 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-5 sm:flex-row">
                        <div className="flex items-center gap-4">
                          <div className="rounded-lg bg-[#F4EFE6] p-2">
                            <QRCodeSVG
                              value={fullGiftUrl}
                              size={84}
                              bgColor="#F4EFE6"
                              fgColor="#0A0A0C"
                              level="M"
                            />
                          </div>
                          <div>
                            <div className="font-mono text-[10px] tracking-[0.2em] text-[#D4A373] uppercase">
                              Mã QR Quà Tặng
                            </div>
                            <p className="mt-1 max-w-xs text-xs text-[#8E8B82]">
                              Quét hoặc gửi đường dẫn này để mở không gian giải
                              mã công thức 3D.
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col gap-2 w-full sm:w-auto">
                          <Link
                            href={giftPath}
                            target="_blank"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4A373] px-4 py-2 text-xs font-medium text-[#0A0A0C] transition-colors hover:bg-[#e2b688]"
                          >
                            Mở trang Thiệp QR
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={handleCopyLink}
                            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs text-[#F4EFE6] transition-colors hover:border-[#D4A373] cursor-pointer"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#81B29A]" />
                                Đã sao chép liên kết
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                Sao chép link thiệp
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={handleClose}
                        className="rounded-full border border-white/15 px-5 py-2 text-xs text-[#F4EFE6] hover:border-[#D4A373] cursor-pointer"
                      >
                        Quay lại Phòng Lab
                      </button>
                    </div>
                  </div>
                ) : (
                  /* FORM STATE: Label Inputs + Size + 2 Action Tabs */
                  <div className="space-y-6">
                    {/* 1. Custom Label Inputs */}
                    <div>
                      <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#D4A373] uppercase">
                        1. Khắc thông tin lên nhãn chai
                      </h3>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-xs text-[#8E8B82]">
                            Tên mùi hương
                          </label>
                          <input
                            type="text"
                            maxLength={32}
                            value={effectiveScentName}
                            onChange={(e) => handleScentNameChange(e.target.value)}
                            placeholder="VD: Tháng Mười Một"
                            className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2 text-sm text-[#F4EFE6] placeholder:text-[#8E8B82]/50 focus:border-[#D4A373] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs text-[#8E8B82]">
                            Dành tặng / Chủ nhân
                          </label>
                          <input
                            type="text"
                            maxLength={32}
                            value={labelData.recipient}
                            onChange={(e) =>
                              updateLabelData({ recipient: e.target.value })
                            }
                            placeholder="VD: Cho Minh Anh"
                            className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2 text-sm text-[#F4EFE6] placeholder:text-[#8E8B82]/50 focus:border-[#D4A373] focus:outline-none"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-xs text-[#8E8B82]">
                            Lời nhắn ngắn trên nhãn &amp; Thiệp QR
                          </label>
                          <input
                            type="text"
                            maxLength={80}
                            value={labelData.message}
                            onChange={(e) =>
                              updateLabelData({ message: e.target.value })
                            }
                            placeholder="VD: Chúc cậu luôn bình yên"
                            className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2 text-sm text-[#F4EFE6] placeholder:text-[#8E8B82]/50 focus:border-[#D4A373] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    {/* 2. Bottle Size Selector */}
                    <div>
                      <h3 className="font-mono text-[11px] tracking-[0.2em] text-[#D4A373] uppercase">
                        2. Chọn dung tích thủ công
                      </h3>
                      <div className="mt-3 grid grid-cols-3 gap-2.5">
                        {BOTTLE_SIZES.map((size) => {
                          const active = labelData.bottleSize === size.ml;
                          return (
                            <button
                              key={size.ml}
                              type="button"
                              onClick={() =>
                                updateLabelData({ bottleSize: size.ml })
                              }
                              className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                                active
                                  ? "border-[#D4A373] bg-[#D4A373]/12 shadow-[0_0_20px_rgba(212,163,115,0.15)]"
                                  : "border-white/[0.08] bg-[#131318] hover:border-white/20"
                              }`}
                            >
                              <div className="font-mono text-sm font-semibold text-[#F4EFE6]">
                                {size.ml}ml
                              </div>
                              <div className="mt-0.5 font-mono text-xs text-[#D4A373]">
                                {size.priceFormatted}
                              </div>
                              <div className="mt-1 text-[10px] leading-snug text-[#8E8B82]">
                                {size.sprays}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 3. Two Action Tabs */}
                    <div>
                      <div className="grid grid-cols-2 gap-1 rounded-xl border border-white/[0.08] bg-[#131318] p-1">
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab("delivery");
                            setFormError(null);
                          }}
                          className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium transition-all cursor-pointer ${
                            activeTab === "delivery"
                              ? "bg-[#D4A373] text-[#0A0A0C]"
                              : "text-[#8E8B82] hover:text-[#F4EFE6]"
                          }`}
                        >
                          <Package className="h-3.5 w-3.5" />
                          Đặt pha chế &amp; Giao hàng
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setActiveTab("appointment");
                            setFormError(null);
                          }}
                          className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-xs font-medium transition-all cursor-pointer ${
                            activeTab === "appointment"
                              ? "bg-[#D4A373] text-[#0A0A0C]"
                              : "text-[#8E8B82] hover:text-[#F4EFE6]"
                          }`}
                        >
                          <Calendar className="h-3.5 w-3.5" />
                          Đặt lịch đến quầy trải nghiệm
                        </button>
                      </div>

                      {/* Office Hours Notice */}
                      <div className="mt-3 flex items-start gap-2.5 rounded-lg border border-[#D4A373]/25 bg-[#D4A373]/[0.06] px-3.5 py-2.5 text-[11px] leading-relaxed text-[#F4EFE6]/85">
                        <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4A373]" />
                        <span>{BRAND_INFO.officeHoursNotice}</span>
                      </div>

                      {formError && (
                        <p className="mt-3 rounded-lg border border-[#E07A5F]/40 bg-[#E07A5F]/10 px-3.5 py-2 text-xs text-[#E07A5F]">
                          {formError}
                        </p>
                      )}

                      {activeTab === "delivery" ? (
                        <form
                          onSubmit={handleDeliverySubmit}
                          className="mt-4 space-y-3"
                        >
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <input
                              type="text"
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              placeholder="Họ và tên người đặt *"
                              className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#8E8B82]/60 focus:border-[#D4A373] focus:outline-none"
                            />
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="Số điện thoại liên hệ *"
                              className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#8E8B82]/60 focus:border-[#D4A373] focus:outline-none"
                            />
                          </div>
                          <input
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            placeholder="Địa chỉ nhận hàng chi tiết *"
                            className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#8E8B82]/60 focus:border-[#D4A373] focus:outline-none"
                          />
                          <input
                            type="text"
                            value={orderNote}
                            onChange={(e) => setOrderNote(e.target.value)}
                            placeholder="Ghi chú gói quà / thời gian giao mong muốn (tuỳ chọn)"
                            className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#8E8B82]/60 focus:border-[#D4A373] focus:outline-none"
                          />

                          <div className="flex items-center justify-between pt-2">
                            <div>
                              <span className="text-xs text-[#8E8B82]">
                                Tổng thanh toán ({selectedSizeObj.ml}ml):
                              </span>
                              <div className="font-mono text-lg font-semibold text-[#D4A373]">
                                {selectedSizeObj.priceFormatted}
                              </div>
                            </div>
                            <button
                              type="submit"
                              className="rounded-full bg-[#D4A373] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#0A0A0C] uppercase transition-all hover:bg-[#e5b98b] hover:shadow-[0_0_24px_rgba(212,163,115,0.4)] cursor-pointer"
                            >
                              Xác nhận đặt pha chế
                            </button>
                          </div>
                        </form>
                      ) : (
                        <form
                          onSubmit={handleAppointmentSubmit}
                          className="mt-4 space-y-3"
                        >
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <input
                              type="text"
                              value={customerName}
                              onChange={(e) => setCustomerName(e.target.value)}
                              placeholder="Họ và tên khách ghé quầy *"
                              className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#8E8B82]/60 focus:border-[#D4A373] focus:outline-none"
                            />
                            <input
                              type="tel"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              placeholder="Số điện thoại xác nhận *"
                              className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#8E8B82]/60 focus:border-[#D4A373] focus:outline-none"
                            />
                          </div>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-[11px] text-[#8E8B82]">
                                Chọn ngày (Thứ 2 – Thứ 7)
                              </label>
                              <select
                                value={apptDate}
                                onChange={(e) => setApptDate(e.target.value)}
                                className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#D4A373] focus:outline-none"
                              >
                                {workingDates.map((d) => (
                                  <option
                                    key={d.value}
                                    value={d.value}
                                    className="bg-[#131318]"
                                  >
                                    {d.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="mb-1 block text-[11px] text-[#8E8B82]">
                                Chọn khung giờ (09:00 – 18:00)
                              </label>
                              <select
                                value={apptSlot}
                                onChange={(e) => setApptSlot(e.target.value)}
                                className="w-full rounded-lg border border-white/[0.1] bg-[#131318] px-3.5 py-2.5 text-sm text-[#F4EFE6] focus:border-[#D4A373] focus:outline-none"
                              >
                                {TIME_SLOTS.map((slot) => (
                                  <option
                                    key={slot}
                                    value={slot}
                                    className="bg-[#131318]"
                                  >
                                    {slot}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          {/* Auto-attached Formula Snapshot */}
                          <div className="rounded-lg border border-white/[0.08] bg-[#131318] p-3">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-mono text-[#D4A373]">
                                Đính kèm công thức {formulaCode} ({concentration})
                              </span>
                              <span className="inline-flex items-center gap-1 text-[#8E8B82]">
                                <MapPin className="h-3 w-3" />
                                18 Ngõ Đặng Thai Mai
                              </span>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {items.map((item) => {
                                const ing = getIngredient(item.symbol);
                                return (
                                  <span
                                    key={item.symbol}
                                    className="inline-flex items-center gap-1 rounded-full border border-white/[0.08] bg-[#0A0A0C] px-2.5 py-0.5 font-mono text-[10px] text-[#F4EFE6]/90"
                                  >
                                    <span
                                      className="h-1.5 w-1.5 rounded-full"
                                      style={{ backgroundColor: ing.color }}
                                    />
                                    {ing.symbol} {ing.name} {item.percent}%
                                  </span>
                                );
                              })}
                            </div>
                            <p className="mt-2 text-[11px] text-[#8E8B82]">
                              Chủ quầy sẽ chuẩn bị sẵn mẫu nguyên liệu theo đúng
                              tỉ lệ trên để bạn đến ngửi thử trực tiếp.
                            </p>
                          </div>

                          <div className="flex justify-end pt-1">
                            <button
                              type="submit"
                              className="rounded-full bg-[#D4A373] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-[#0A0A0C] uppercase transition-all hover:bg-[#e5b98b] hover:shadow-[0_0_24px_rgba(212,163,115,0.4)] cursor-pointer"
                            >
                              Đặt lịch thử mùi tại quầy
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
