"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles, X } from "lucide-react";
import {
  generateQuizRecommendation,
  QuizAnswers,
} from "@/lib/scentEngine";
import { useLabStore } from "@/store/useLabStore";

interface PerfumerQuizModalProps {
  open: boolean;
  onClose: () => void;
}

const QUESTIONS = [
  {
    key: "recipient" as const,
    step: "Câu hỏi 01 / 03",
    title: "Bạn tạo mùi hương này cho ai?",
    subtitle: "Mỗi đối tượng gợi mở một độ gần gũi và cách tỏa hương khác nhau.",
    options: [
      {
        value: "self",
        label: "Cho bản thân",
        desc: "Một không gian hương riêng tư để đồng hành mỗi ngày.",
      },
      {
        value: "lover",
        label: "Tặng người yêu",
        desc: "Lời nhắn thân mật, lưu luyến và giàu chiều sâu cảm xúc.",
      },
      {
        value: "friend",
        label: "Tặng bạn bè & đồng nghiệp",
        desc: "Tinh tế, dễ gần và mang ý nghĩa chúc lành.",
      },
    ],
  },
  {
    key: "personality" as const,
    step: "Câu hỏi 02 / 03",
    title: "Tính cách hoặc năng lượng nổi bật?",
    subtitle: "Hãy chọn sắc thái chạm đúng nhất vào khí chất của người nhận.",
    options: [
      {
        value: "calm",
        label: "Tĩnh lặng & sâu lắng",
        desc: "Trầm ổn, thích khoảng lặng và những chi tiết giàu nội tâm.",
      },
      {
        value: "fresh",
        label: "Phóng khoáng & tươi mới",
        desc: "Trong trẻo, cởi mở và luôn mang lại sinh khí nhẹ nhàng.",
      },
      {
        value: "warm",
        label: "Ấm áp & gần gũi",
        desc: "Dịu dàng, chân thành như một cái ôm vỗ về giữa ngày lạnh.",
      },
      {
        value: "mysterious",
        label: "Bí ẩn & cuốn hút",
        desc: "Bản lĩnh, kín đáo và để lại dư âm khó quên.",
      },
    ],
  },
  {
    key: "occasion" as const,
    step: "Câu hỏi 03 / 03",
    title: "Không gian sử dụng chính?",
    subtitle: "Hoàn cảnh sẽ quyết định độ thoáng hay đậm sâu của nồng độ tinh dầu.",
    options: [
      {
        value: "day",
        label: "Ban ngày & công sở",
        desc: "Sạch sẽ, thanh nhã và tạo thiện cảm ở cự ly gần.",
      },
      {
        value: "night",
        label: "Buổi tối & tiệc hẹn",
        desc: "Nồng nàn hơn, tỏa sáng dưới ánh đèn vàng và không khí đêm.",
      },
      {
        value: "rain",
        label: "Những ngày mưa & thư giãn",
        desc: "Êm dịu, ấm áp để đọc sách, nghe nhạc hoặc nghỉ ngơi.",
      },
    ],
  },
];

export default function PerfumerQuizModal({
  open,
  onClose,
}: PerfumerQuizModalProps) {
  const loadFormula = useLabStore((s) => s.loadFormula);
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});

  const currentQuestion = QUESTIONS[stepIndex];
  const currentValue = answers[currentQuestion.key];

  const handleSelect = (val: string) => {
    const updated = { ...answers, [currentQuestion.key]: val } as Partial<QuizAnswers>;
    setAnswers(updated);

    if (stepIndex < QUESTIONS.length - 1) {
      window.setTimeout(() => setStepIndex((s) => s + 1), 180);
    } else {
      const rec = generateQuizRecommendation(updated as QuizAnswers);
      loadFormula({
        items: rec.items,
        concentration: rec.concentration,
        scentName: rec.title,
        perfumerBanner: rec.perfumerNote,
      });
      setStepIndex(0);
      setAnswers({});
      onClose();
    }
  };

  const handleClose = () => {
    setStepIndex(0);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="quiz-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#131318] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.08] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[#D4A373]" />
                <span className="font-mono text-[11px] tracking-[0.22em] text-[#D4A373] uppercase">
                  Chủ quầy tư vấn · {currentQuestion.step}
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#8E8B82] hover:text-[#F4EFE6] cursor-pointer"
                aria-label="Đóng bảng tư vấn"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Progress bar */}
            <div className="h-0.5 w-full bg-white/[0.06]">
              <div
                className="h-full bg-[#D4A373] transition-all duration-300"
                style={{ width: `${((stepIndex + 1) / QUESTIONS.length) * 100}%` }}
              />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-8">
              <h3 className="font-serif text-3xl font-light text-[#F4EFE6]">
                {currentQuestion.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#8E8B82]">
                {currentQuestion.subtitle}
              </p>

              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((opt) => {
                  const selected = currentValue === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelect(opt.value)}
                      className={`group flex w-full items-center justify-between rounded-xl border p-4 text-left transition-all cursor-pointer ${
                        selected
                          ? "border-[#D4A373] bg-[#D4A373]/12"
                          : "border-white/[0.08] bg-[#0A0A0C]/70 hover:border-[#D4A373]/50 hover:bg-[#0A0A0C]"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-medium text-[#F4EFE6] group-hover:text-[#D4A373] transition-colors">
                          {opt.label}
                        </div>
                        <div className="mt-0.5 text-xs text-[#8E8B82]">
                          {opt.desc}
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#8E8B82] transition-transform group-hover:translate-x-1 group-hover:text-[#D4A373]" />
                    </button>
                  );
                })}
              </div>

              {stepIndex > 0 && (
                <div className="mt-6 flex justify-start">
                  <button
                    type="button"
                    onClick={() => setStepIndex((s) => Math.max(0, s - 1))}
                    className="inline-flex items-center gap-1.5 text-xs text-[#8E8B82] hover:text-[#F4EFE6] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Quay lại câu trước
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
