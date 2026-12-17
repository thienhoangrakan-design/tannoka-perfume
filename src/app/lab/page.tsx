import type { Metadata } from "next";
import ScentLabWorkspace from "@/components/lab/ScentLabWorkspace";

export const metadata: Metadata = {
  title: "The Scent Lab — Phòng Điều Chế Phân Tử | GRENOUILLE",
  description:
    "Tự tay lựa chọn nguyên tố mùi hương, quan sát cấu trúc phân tử 3D theo thời gian thực và khắc nhãn chai nước hoa mang dấu ấn riêng tại Grenouille.",
};

export default function LabPage() {
  return <ScentLabWorkspace />;
}
