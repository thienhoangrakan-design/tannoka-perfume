import { IngredientSymbol } from "./ingredients";

export type Concentration = "EDT" | "EDP" | "Extrait";

export interface FormulaItem {
  symbol: IngredientSymbol;
  percent: number;
}

export interface SignatureScent {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  story: string;
  giftMeaning: string;
  concentration: Concentration;
  items: FormulaItem[];
  accentColor: string;
}

export const BRAND_INFO = {
  name: "GRENOUILLE",
  tagline: "Olfactory Studio & Scent Lab",
  address: "18 Ngõ Đặng Thai Mai, Quận Tây Hồ, Hà Nội",
  hotline: "024 3982 1744",
  email: "atelier@grenouille.vn",
  hours: "09:00 – 18:00 (Thứ 2 – Thứ 7)",
  officeHoursNotice:
    "Grenouille tiếp nhận và phản hồi xác nhận công thức trong khung giờ hành chính (09:00 – 18:00, Thứ 2 – Thứ 7).",
} as const;

export const CONCENTRATIONS: Record<
  Concentration,
  {
    code: Concentration;
    label: string;
    shortDesc: string;
    oilRatio: string;
    longevity: string;
    sillage: string;
    sparkleDensity: number;
    rotationSpeed: number;
    depthFactor: number;
  }
> = {
  EDT: {
    code: "EDT",
    label: "EDT (Nhẹ thoáng)",
    shortDesc: "Thanh thoát, bay bổng, dễ dùng hằng ngày.",
    oilRatio: "10% – 12% tinh dầu",
    longevity: "4 – 5 giờ",
    sillage: "Gần da, tinh tế",
    sparkleDensity: 28,
    rotationSpeed: 1.15,
    depthFactor: 0.72,
  },
  EDP: {
    code: "EDP",
    label: "EDP (Cân bằng)",
    shortDesc: "Tròn đầy giữa độ tỏa và chiều sâu lưu hương.",
    oilRatio: "18% – 20% tinh dầu",
    longevity: "7 – 9 giờ",
    sillage: "Vừa phải, cuốn hút",
    sparkleDensity: 56,
    rotationSpeed: 0.85,
    depthFactor: 0.92,
  },
  Extrait: {
    code: "Extrait",
    label: "Extrait (Đậm sâu)",
    shortDesc: "Cô đặc thủ công, lưu dấu ấn lâu dài và trầm lắng.",
    oilRatio: "28% – 32% tinh dầu",
    longevity: "10 – 14 giờ",
    sillage: "Sâu lắng, vương vấn",
    sparkleDensity: 96,
    rotationSpeed: 0.52,
    depthFactor: 1.18,
  },
};

export interface BottleSizeOption {
  ml: 10 | 30 | 50;
  label: string;
  price: number;
  priceFormatted: string;
  sprays: string;
}

export const BOTTLE_SIZES: BottleSizeOption[] = [
  {
    ml: 10,
    label: "10ml — 320.000đ",
    price: 320000,
    priceFormatted: "320.000đ",
    sprays: "~140 lần xịt · Dạng ống du lịch",
  },
  {
    ml: 30,
    label: "30ml — 750.000đ",
    price: 750000,
    priceFormatted: "750.000đ",
    sprays: "~420 lần xịt · Chai thủ công tiêu chuẩn",
  },
  {
    ml: 50,
    label: "50ml — 1.150.000đ",
    price: 1150000,
    priceFormatted: "1.150.000đ",
    sprays: "~700 lần xịt · Kèm hộp quà khắc tên",
  },
];

export const PRELOADER_QUOTES: string[] = [
  "Ký ức có thể phai màu, nhưng một tầng hương quen đủ sức kéo cả một mùa trở lại.",
  "Có những lời không cần cất lên — chỉ cần lưu lại trên cổ tay người ở lại.",
  "Mùi hương là kiến trúc vô hình của cảm xúc.",
  "Tặng ai đó một mùi hương là tặng họ một không gian để trở về.",
  "Mỗi công thức là một bản ghi chép hóa học của những rung động riêng tư.",
];

export const SIGNATURE_SCENTS: SignatureScent[] = [
  {
    id: "mua-dang-thai-mai",
    number: "No. 01",
    name: "Mưa Đặng Thai Mai",
    subtitle: "Tặng sự tĩnh lặng sau một ngày dài.",
    story:
      "Lá sung xanh ướt mưa mở ra một khoảng sân nhỏ ven Hồ Tây, nơi tách trà đen hun khói còn vương hơi ấm đặt cạnh bức vách gỗ tuyết tùng cũ.",
    giftMeaning: "Tặng sự tĩnh lặng sau một ngày dài.",
    concentration: "EDP",
    items: [
      { symbol: "Fg", percent: 25 },
      { symbol: "Bt", percent: 40 },
      { symbol: "Cd", percent: 35 },
    ],
    accentColor: "#6B9080",
  },
  {
    id: "nang-som-ho-tay",
    number: "No. 02",
    name: "Nắng Sớm Hồ Tây",
    subtitle: "Tặng nguồn năng lượng trong trẻo cho khởi đầu mới.",
    story:
      "Ánh nắng đầu ngày lấp lánh trên vỏ cam Bergamot và quýt Yuzu giòn tan, khẽ chạm vào cánh nhài đêm còn đọng sương rồi lắng xuống lớp đàn hương dịu êm.",
    giftMeaning: "Tặng nguồn năng lượng trong trẻo cho khởi đầu mới.",
    concentration: "EDT",
    items: [
      { symbol: "Bg", percent: 35 },
      { symbol: "Yz", percent: 20 },
      { symbol: "Js", percent: 30 },
      { symbol: "Sw", percent: 15 },
    ],
    accentColor: "#F4D35E",
  },
  {
    id: "phong-doc-dem",
    number: "No. 03",
    name: "Phòng Đọc Đêm",
    subtitle: "Dành cho bản lĩnh trầm tĩnh và chiều sâu nội tâm.",
    story:
      "Một chút cay sắc của tiêu hồng dẫn lối vào căn phòng ánh đèn vàng, nơi mùi trà hun khói hòa quyện cùng bìa da thuộc mềm và nhựa hổ phách trầm lắng.",
    giftMeaning: "Dành cho bản lĩnh trầm tĩnh và chiều sâu nội tâm.",
    concentration: "Extrait",
    items: [
      { symbol: "Pp", percent: 15 },
      { symbol: "Bt", percent: 35 },
      { symbol: "Lt", percent: 25 },
      { symbol: "Am", percent: 25 },
    ],
    accentColor: "#B5651D",
  },
  {
    id: "lua-va-ho-phach",
    number: "No. 04",
    name: "Lụa & Hổ Phách",
    subtitle: "Lời nhắn của sự dịu dàng, ấm áp và gần gũi.",
    story:
      "Cánh hồng Damask và lớp phấn diên vĩ mịn như lụa chạm vào hơi ấm ngọt ngào của vanilla đậu tonka và đàn hương kem — mềm mại mà khó rời xa.",
    giftMeaning: "Lời nhắn của sự dịu dàng, ấm áp và gần gũi.",
    concentration: "EDP",
    items: [
      { symbol: "Rs", percent: 30 },
      { symbol: "Ir", percent: 25 },
      { symbol: "Vn", percent: 30 },
      { symbol: "Sw", percent: 15 },
    ],
    accentColor: "#C97B84",
  },
];
