export type ScentLayer = "top" | "heart" | "base";

export type ScentFamily =
  | "Cam chanh"
  | "Cay ấm"
  | "Tươi mát"
  | "Xanh mộc"
  | "Hoa cỏ"
  | "Trà & Khói"
  | "Thảo mộc"
  | "Gỗ"
  | "Ngọt ấm"
  | "Da & Khói";

export type IngredientSymbol =
  | "Bg"
  | "Yz"
  | "Pp"
  | "Mt"
  | "Fg"
  | "Js"
  | "Rs"
  | "Bt"
  | "Lv"
  | "Ir"
  | "Cd"
  | "Sw"
  | "Vn"
  | "Lt"
  | "Am";

export interface Ingredient {
  atomicNumber: number;
  symbol: IngredientSymbol;
  name: string;
  botanical: string;
  layer: ScentLayer;
  family: ScentFamily;
  intensity: number; // 1-10
  color: string;
  note: string;
  origin: string;
}

export const LAYER_META: Record<
  ScentLayer,
  { label: string; shortLabel: string; en: string; desc: string; idealRatio: number }
> = {
  top: {
    label: "Hương đầu",
    shortLabel: "Đầu",
    en: "Top Notes",
    desc: "Ấn tượng đầu tiên, bay bổng và mở lối cảm xúc trong 15–30 phút đầu.",
    idealRatio: 0.2,
  },
  heart: {
    label: "Hương giữa",
    shortLabel: "Giữa",
    en: "Heart Notes",
    desc: "Linh hồn của công thức, ngân vang êm ái suốt 3–5 giờ trên da.",
    idealRatio: 0.5,
  },
  base: {
    label: "Hương cuối",
    shortLabel: "Cuối",
    en: "Base Notes",
    desc: "Nền móng lưu luyến, giữ lại ký ức mùi hương bền bỉ đến cuối ngày.",
    idealRatio: 0.3,
  },
};

export const INGREDIENTS: Ingredient[] = [
  // HƯƠNG ĐẦU (TOP)
  {
    atomicNumber: 1,
    symbol: "Bg",
    name: "Cam Bergamot",
    botanical: "Citrus bergamia",
    layer: "top",
    family: "Cam chanh",
    intensity: 6,
    color: "#F4D35E",
    note: "Vỏ cam chín mọng ánh nắng sớm, thanh tao và có chút đắng nhẹ đầy sang trọng.",
    origin: "Calabria, Ý",
  },
  {
    atomicNumber: 2,
    symbol: "Yz",
    name: "Quýt Yuzu",
    botanical: "Citrus junos",
    layer: "top",
    family: "Cam chanh",
    intensity: 5,
    color: "#F9A03F",
    note: "Vị cam quýt giòn tan, trong trẻo như hơi sương ban mai trên mặt hồ.",
    origin: "Kochi, Nhật Bản",
  },
  {
    atomicNumber: 3,
    symbol: "Pp",
    name: "Tiêu Hồng",
    botanical: "Schinus molle",
    layer: "top",
    family: "Cay ấm",
    intensity: 7,
    color: "#E07A5F",
    note: "Làn cay ấm sắc sảo, rộn ràng nhưng mềm mại, đánh thức sự tự tin tức thì.",
    origin: "Đảo Réunion",
  },
  {
    atomicNumber: 4,
    symbol: "Mt",
    name: "Bạc Hà Rừng",
    botanical: "Mentha arvensis",
    layer: "top",
    family: "Tươi mát",
    intensity: 6,
    color: "#81B29A",
    note: "Hơi thở mát lành của tán lá ẩm sương, giải phóng mọi bức bối.",
    origin: "Cao nguyên Bắc Bộ",
  },
  {
    atomicNumber: 5,
    symbol: "Fg",
    name: "Lá Sung Xanh",
    botanical: "Ficus carica",
    layer: "top",
    family: "Xanh mộc",
    intensity: 6,
    color: "#6B9080",
    note: "Nhựa lá xanh tươi vừa bẻ cành, pha chút ẩm mượt của vườn cây sau mưa.",
    origin: "Địa Trung Hải",
  },

  // HƯƠNG GIỮA (HEART)
  {
    atomicNumber: 6,
    symbol: "Js",
    name: "Hoa Nhài Đêm",
    botanical: "Jasminum grandiflorum",
    layer: "heart",
    family: "Hoa cỏ",
    intensity: 8,
    color: "#F2E9E4",
    note: "Cánh hoa trắng nở muộn dưới trăng, ngọt thanh, quyến rũ mà vẫn thuần khiết.",
    origin: "Grasse, Pháp",
  },
  {
    atomicNumber: 7,
    symbol: "Rs",
    name: "Hồng Damask",
    botanical: "Rosa damascena",
    layer: "heart",
    family: "Hoa cỏ",
    intensity: 7,
    color: "#C97B84",
    note: "Đóa hồng nhung đẫm sương, mượt mà như dải lụa cổ điển không bao giờ cũ.",
    origin: "Isparta, Thổ Nhĩ Kỳ",
  },
  {
    atomicNumber: 8,
    symbol: "Bt",
    name: "Trà Đen Hun Khói",
    botanical: "Camellia sinensis",
    layer: "heart",
    family: "Trà & Khói",
    intensity: 7,
    color: "#9C6644",
    note: "Búp trà sao khói củi thông, ấm trầm, thiền định và giàu chiều sâu tự sự.",
    origin: "Vũ Di Sơn",
  },
  {
    atomicNumber: 9,
    symbol: "Lv",
    name: "Oải Hương Khô",
    botanical: "Lavandula angustifolia",
    layer: "heart",
    family: "Thảo mộc",
    intensity: 6,
    color: "#9A8C98",
    note: "Cánh hoa thảo mộc phơi nắng gió, sạch sẽ, an yên và dịu nhẹ tâm trí.",
    origin: "Provence, Pháp",
  },
  {
    atomicNumber: 10,
    symbol: "Ir",
    name: "Diên Vĩ Phấn",
    botanical: "Iris pallida",
    layer: "heart",
    family: "Hoa cỏ",
    intensity: 7,
    color: "#B8B8D1",
    note: "Hương rễ diên vĩ ủ ba năm, mịn màng như lớp phấn cổ điển phủ lên giấy cũ.",
    origin: "Florence, Ý",
  },

  // HƯƠNG CUỐI (BASE)
  {
    atomicNumber: 11,
    symbol: "Cd",
    name: "Gỗ Tuyết Tùng",
    botanical: "Cedrus atlantica",
    layer: "base",
    family: "Gỗ",
    intensity: 8,
    color: "#8D5B4C",
    note: "Thớ gỗ khô mộc mạc, vững chãi như mái hiên trú mưa giữa rừng thông lặng gió.",
    origin: "Dãy Atlas, Ma-rốc",
  },
  {
    atomicNumber: 12,
    symbol: "Sw",
    name: "Đàn Hương Kem",
    botanical: "Santalum album",
    layer: "base",
    family: "Gỗ",
    intensity: 8,
    color: "#C69C72",
    note: "Sớ gỗ mềm như kem sữa ấm, ôm ấp làn da bằng sự bình an êm ái.",
    origin: "Mysore, Ấn Độ",
  },
  {
    atomicNumber: 13,
    symbol: "Vn",
    name: "Vanilla Đậu Tonka",
    botanical: "Dipteryx odorata",
    layer: "base",
    family: "Ngọt ấm",
    intensity: 9,
    color: "#E6B89C",
    note: "Vị ngọt trầm từ quả vanilla đen và đậu tonka rang, ấm áp như một cái ôm dài.",
    origin: "Madagascar",
  },
  {
    atomicNumber: 14,
    symbol: "Lt",
    name: "Da Thuộc Mềm",
    botanical: "Suede & Birch Tar",
    layer: "base",
    family: "Da & Khói",
    intensity: 9,
    color: "#5C4033",
    note: "Bìa sách cổ và găng tay da thuộc mịn, bản lĩnh, kín đáo và đầy sức nặng.",
    origin: "Tuscany, Ý",
  },
  {
    atomicNumber: 15,
    symbol: "Am",
    name: "Hổ Phách Trầm",
    botanical: "Labdanum & Benzoin",
    layer: "base",
    family: "Gỗ",
    intensity: 9,
    color: "#B5651D",
    note: "Nhựa cây cổ thụ hóa thạch dưới ánh chiều, sâu thẳm, lấp lánh ánh vàng mật ong.",
    origin: "Oman & Lào",
  },
];

export const INGREDIENT_MAP: Record<IngredientSymbol, Ingredient> = INGREDIENTS.reduce(
  (acc, item) => {
    acc[item.symbol] = item;
    return acc;
  },
  {} as Record<IngredientSymbol, Ingredient>
);

export function getIngredient(symbol: IngredientSymbol): Ingredient {
  return INGREDIENT_MAP[symbol];
}
