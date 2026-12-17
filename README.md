# GRENOUILLE — Olfactory Studio & Scent Lab

Ứng dụng web thương hiệu nước hoa thủ công nghệ thuật **GRENOUILLE** (*18 Ngõ Đặng Thai Mai, Quận Tây Hồ, Hà Nội*), xây dựng bằng **Next.js (App Router) + TypeScript + Tailwind CSS + Three.js (React Three Fiber)**.

---

## Điểm nổi bật

- **Phong cách Dark Artistic Lab (Desktop-first):** Nền đen mực `#0A0A0C`, bề mặt than chì `#131318`, nhấn vàng hổ phách `#D4A373` & đồng ánh kim `#B07D52`, tối ưu dấu tiếng Việt với `Cormorant Garamond`, `Be Vietnam Pro` và `JetBrains Mono`.
- **100% Procedural 3D (không dùng `.glb`/`.hdr` ngoài):** Dựng hoàn toàn bằng hình học Three.js, `MeshPhysicalMaterial` / `MeshTransmissionMaterial`, `Sparkles`, ánh sáng `<Environment>` + `<Lightformer>` và hậu kỳ `Bloom`, import qua `next/dynamic(..., { ssr: false })`.
- **Màn hình chờ luân phiên (Alternating Preloader):** Dùng `localStorage` (`grenouille_loader_mode`) luân phiên giữa **Chế độ A** (giọt tinh dầu rơi tạo 3 vòng sóng đồng tâm) và **Chế độ B** (quote nghệ thuật về mùi hương).
- **Trang chủ 3D Story Scrolling (`/`):** Kết hợp `Lenis` + `GSAP ScrollTrigger` dẫn dắt 4 phân cảnh câu chuyện tặng/nhận mùi hương và nối tiếp **Tủ mùi chữ ký** gồm 4 sáng tạo có sẵn.
- **The Scent Lab (`/lab`):** Trạm điều chế 3 cột toàn màn hình gồm:
  - Bảng tuần hoàn 15 nguyên tố mùi hương (chọn 2–5 nốt), thanh trượt tự cân 100%, **Cân bằng tự động**, nồng độ `EDT / EDP / Extrait` và Quiz 3 câu **Chủ quầy tư vấn**.
  - Sân khấu phân tử 3D tương tác 360° kèm bộ tổng hợp âm thanh thủy tinh bằng **Web Audio API**.
  - **Scent Rule Engine** đọc vị mùi hương theo thời gian thực (Tháp 3 tầng, *"Mùi này giống điều gì?"*, chips cảm xúc, ý nghĩa trao tặng và Ghi chú từ chủ quầy).
- **Đóng gói, Khắc nhãn & Thiệp QR Giải Mã (`/gift/[code]`):** Xem trước nhãn chai thủ công trực tiếp, đặt pha chế giao hàng hoặc đặt lịch đến quầy (09:00 – 18:00, Thứ 2 – Thứ 7), kèm mã QR thật mã hóa Base64 URL-safe UTF-8 **không cần database**.

---

## Cấu trúc mã nguồn

```text
src/
├── app/
│   ├── layout.tsx              # Font Google Tiếng Việt & metadata
│   ├── globals.css             # Theme Dark Artistic Lab & keyframes
│   ├── page.tsx                # Trang chủ 3D Story Scrolling + Bộ sưu tập
│   ├── lab/page.tsx            # Phòng thí nghiệm phân tử The Scent Lab
│   └── gift/[code]/page.tsx    # Trang Thiệp QR Giải mã mùi hương
├── components/
│   ├── preloader/              # AlternatingPreloader (Mode A / Mode B)
│   ├── layout/                 # SiteHeader & SiteFooter
│   ├── home/                   # StoryScrollHomepage & SignatureCollection
│   ├── lab/                    # PeriodicPanel, MoleculeStage, ScentReadingPanel, Quiz, PackagingModal
│   ├── gift/                   # GiftDecoderExperience
│   └── three/                  # StudioEnvironment, StorySculptureCanvas, MoleculeCanvas + dynamic wrappers
├── data/
│   ├── ingredients.ts          # 15 nguyên tố mùi hương (Top / Heart / Base)
│   └── signatureScents.ts      # 4 mùi chữ ký, dung tích, nồng độ, thông tin thương hiệu
├── lib/
│   ├── scentEngine.ts          # Scent Rule Engine, Auto-Balance, Quiz Recommendation
│   ├── formulaCodec.ts         # Mã hóa/giải mã Base64 URL-safe UTF-8 cho Thiệp QR
│   └── sound.ts                # Tổng hợp âm thanh thủy tinh phòng Lab (Web Audio API)
└── store/
    └── useLabStore.ts          # Quản lý trạng thái công thức bằng Zustand
```

---

## Hướng dẫn chạy cục bộ

### Yêu cầu
- Node.js 18.18+ (khuyên dùng Node.js 20 LTS trở lên)

### Cài đặt & khởi chạy

```bash
npm install --legacy-peer-deps
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

### Kiểm tra TypeScript & Build Production

```bash
npm run typecheck
npm run build
npm run start
```

---

## Triển khai lên Vercel (Gợi ý)

1. Push repository này lên GitHub (`https://github.com/thienhoangrakan-design/Perfume-Web`).
2. Đăng nhập [Vercel](https://vercel.com), chọn **Add New Project** → Import `Perfume-Web`.
3. Ở mục **Install Command**, đặt: `npm install --legacy-peer-deps` (hoặc giữ mặc định nếu dùng `.npmrc`).
4. Bấm **Deploy**.
