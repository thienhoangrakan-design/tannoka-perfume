import {
  getIngredient,
  Ingredient,
  IngredientSymbol,
  ScentFamily,
  ScentLayer,
} from "@/data/ingredients";
import { Concentration, FormulaItem } from "@/data/signatureScents";

export interface LayerBreakdown {
  layer: ScentLayer;
  totalPercent: number;
  notes: Array<{ ingredient: Ingredient; percent: number }>;
}

export interface FamilyWeight {
  family: ScentFamily;
  weight: number;
  share: number;
}

export interface ScentAnalysis {
  layers: Record<ScentLayer, LayerBreakdown>;
  familyWeights: FamilyWeight[];
  dominantFamily: ScentFamily;
  accentFamily: ScentFamily | null;
  resemblesText: string;
  moodChips: string[];
  giftSuggestion: string;
  perfumerFeedback: string[];
  balanceScore: number; // 0-100
  weightedIntensity: number; // 1-10
}

type FamilyPairKey = `${ScentFamily}|${ScentFamily}`;

const PAIR_DESCRIPTIONS: Partial<Record<FamilyPairKey, string>> = {
  "Gỗ|Cam chanh":
    "Giống một buổi sáng sương tan trong khu vườn bưởi cạnh căn nhà gỗ cũ, nơi nắng sớm len qua kẽ lá.",
  "Cam chanh|Gỗ":
    "Giống ly trà cam vàng đặt trên chiếc bàn gỗ sồi vừa đánh vecni, vừa thanh sáng vừa vững chãi.",
  "Gỗ|Trà & Khói":
    "Giống mùi một thư viện cổ đón nắng chiều bên tách trà đen nóng còn bảng lảng làn khói mỏng.",
  "Trà & Khói|Gỗ":
    "Giống khoảnh khắc ngồi bên khung cửa gỗ nhìn mưa rơi, hai tay ôm chén trà sao khói ấm áp.",
  "Hoa cỏ|Ngọt ấm":
    "Giống tấm lụa mịn phảng phất mùi kem vani và những cánh hoa nhài vừa hé nở lúc nửa đêm.",
  "Ngọt ấm|Hoa cỏ":
    "Giống căn bếp nhỏ thơm lừng đậu tonka rang, bên bệ cửa sổ cắm một bình hồng nhung đẫm sương.",
  "Gỗ|Da & Khói":
    "Giống mùi chiếc áo khoác da thuộc cất trong tủ gỗ tuyết tùng — kín đáo, điềm tĩnh và đầy khí chất.",
  "Da & Khói|Gỗ":
    "Giống một phòng đọc đêm có ghế bành da nâu cũ, ánh đèn hổ phách dịu và hương gỗ trầm lặng.",
  "Gỗ|Ngọt ấm":
    "Giống hơi ấm từ lò sưởi gỗ đàn hương trong đêm đông, thoảng vị ngọt trầm như kẹo mạch nha cổ điển.",
  "Ngọt ấm|Gỗ":
    "Giống chiếc khăn len cashmere vương mùi vanilla trầm ấm và lớp gỗ mịn màng ôm sát cổ tay.",
  "Gỗ|Xanh mộc":
    "Giống lối mòn xuyên rừng thông sau cơn mưa rào, nhựa lá xanh tươi quyện vào thân gỗ ẩm mát.",
  "Xanh mộc|Gỗ":
    "Giống khu vườn kín sau bức tường đá rêu phong, thơm mùi lá sung vừa bẻ cành và gỗ khô mộc mạc.",
  "Hoa cỏ|Gỗ":
    "Giống đóa hoa trắng đặt trong hộp gỗ đàn hương chạm khắc — vừa thanh nhã vừa sâu lắng.",
  "Gỗ|Hoa cỏ":
    "Giống một buổi chiều yên ả trong nhà gỗ cổ, gió thổi qua giàn hoa nhài ngoài hiên vào phòng.",
  "Cam chanh|Hoa cỏ":
    "Giống sáng mùa xuân đi dạo qua khu chợ hoa ven hồ, làn gió mang theo hương vỏ quýt tươi và cánh nhài tinh khôi.",
  "Hoa cỏ|Cam chanh":
    "Giống chiếc váy trắng phơi dưới nắng sớm, đượm hương phấn hoa mềm mại cùng tia nắng cam chanh rạng rỡ.",
  "Trà & Khói|Da & Khói":
    "Giống mùi cuốn sổ tay bọc da cũ đặt cạnh ấm trà hun khói trong một đêm làm việc thật tập trung.",
  "Da & Khói|Trà & Khói":
    "Giống góc quán cà phê jazz ánh đèn mờ, nơi hơi trà khói quyện cùng mùi da thuộc sang trọng.",
  "Cay ấm|Da & Khói":
    "Giống bước chân dứt khoát khi bước vào một căn phòng lớn — chút cay sắc của tiêu hồng trên nền da thuộc vững vàng.",
  "Da & Khói|Cay ấm":
    "Giống ánh nhìn trầm tĩnh và bản lĩnh, điểm xuyết tia lửa cay ấm khẽ bùng lên lúc chạm mặt.",
  "Cay ấm|Gỗ":
    "Giống xưởng mộc thủ công buổi chiều thu, thoang thoảng mùi gỗ bào mới và hạt tiêu hồng giã dập.",
  "Gỗ|Cay ấm":
    "Giống một chuyến tàu đêm xuyên rừng, khoang gỗ ấm áp phảng phất gia vị cay dịu đầy lôi cuốn.",
  "Trà & Khói|Xanh mộc":
    "Giống hiên trà nhìn ra vườn cây ướt mưa ở Tây Hồ, xanh mộc, thanh sạch và cực kỳ tĩnh tâm.",
  "Xanh mộc|Trà & Khói":
    "Giống buổi sớm hái lá trà đẫm sương trên sườn đồi, phảng phất làn khói bếp nhẹ xa xa.",
  "Hoa cỏ|Thảo mộc":
    "Giống căn phòng nghỉ màu trắng tinh khôi ở miền quê nước Pháp, thoảng hương oải hương khô và phấn diên vĩ.",
  "Thảo mộc|Gỗ":
    "Giống tiếng thở phào nhẹ nhõm sau một tuần bận rộn — mùi thảo mộc dịu mát lắng trên nền gỗ tuyết tùng an yên.",
  "Tươi mát|Gỗ":
    "Giống bầu không khí trong vắt trên đỉnh núi sớm mai, gió bạc hà lướt qua rừng tuyết tùng trầm mặc.",
  "Tươi mát|Cam chanh":
    "Giống cốc nước đá vắt quýt tươi thả vài lá bạc hà rừng giữa trưa hè rực nắng.",
  "Cam chanh|Cay ấm":
    "Giống tia nắng đầu ngày đầy sinh lực, tươi sáng ở lớp vỏ cam nhưng ẩn chứa cá tính sắc sảo bên trong.",
  "Ngọt ấm|Trà & Khói":
    "Giống tách trà sữa khói pha vanilla đen trong một chiều mưa se lạnh, vừa êm dịu vừa gây thương nhớ.",
  "Trà & Khói|Hoa cỏ":
    "Giống tách trà ướp hoa nhài cổ truyền, vừa có chiều sâu trầm mặc của trà vừa mềm mại hương hoa.",
  "Hoa cỏ|Da & Khói":
    "Giống bức thư tình gấp trong bìa da cũ, mùi hồng Damask ngọt ngào đối lập đầy quyến rũ với nét gai góc kín đáo.",
  "Ngọt ấm|Da & Khói":
    "Giống dư vị mật ong trầm quyện khói da thuộc — sâu thẳm, quyến rũ và mang hơi thở của những buổi tiệc đêm.",
  "Thảo mộc|Ngọt ấm":
    "Giống chiếc gối vải lanh thơm oải hương khô và hơi sữa ấm vani, vỗ về giấc ngủ thật sâu.",
  "Xanh mộc|Cam chanh":
    "Giống khu vườn nhiệt đới sau cơn mưa rào, ánh nắng chiếu xuống lá sung xanh bóng và trái quýt còn đọng giọt nước.",
};

const SINGLE_FAMILY_DESCRIPTIONS: Record<ScentFamily, string> = {
  "Cam chanh":
    "Giống làn gió sáng lướt qua vườn cam chín ven hồ, trong trẻo, phóng khoáng và tràn đầy sinh khí.",
  "Cay ấm":
    "Giống ánh lửa nhỏ nhảy múa trong đêm se lạnh — sắc sảo, rộn ràng và không thể trộn lẫn.",
  "Tươi mát":
    "Giống hơi thở đầu tiên khi mở cửa sổ đón gió sớm trên cao nguyên đầy sương.",
  "Xanh mộc":
    "Giống khoảnh khắc chạm tay vào tán lá non sau cơn mưa, mộc mạc, tự nhiên và giàu sức sống.",
  "Hoa cỏ":
    "Giống một khu vườn kín nở rộ lúc chạng vạng, mềm mại như lụa và phảng phất nét cổ điển.",
  "Trà & Khói":
    "Giống một buổi thưởng trà tĩnh tại bên khung cửa gỗ, chậm rãi, tự sự và lắng đọng.",
  "Thảo mộc":
    "Giống bó thảo mộc phơi khô treo bên hiên nắng, tinh sạch, nhẹ nhõm và xoa dịu mọi ồn ào.",
  "Gỗ": "Giống căn nhà gỗ giữa rừng thông trầm mặc — vững chãi, ấm áp và mang lại cảm giác được chở che.",
  "Ngọt ấm":
    "Giống chiếc áo len dày thơm mùi kem vani trong chiều đông, gần gũi và đầy nâng niu.",
  "Da & Khói":
    "Giống phòng đọc ánh đèn vàng với ghế da thuộc cũ, sâu sắc, điềm tĩnh và giàu bản lĩnh.",
};

const FAMILY_MOODS: Record<ScentFamily, string[]> = {
  "Cam chanh": ["Trong trẻo", "Sảng khoái", "Rạng rỡ"],
  "Cay ấm": ["Bản lĩnh", "Sắc sảo", "Cuốn hút"],
  "Tươi mát": ["Tự do", "Thanh sạch", "Nhẹ nhõm"],
  "Xanh mộc": ["An nhiên", "Mộc mạc", "Tươi mới"],
  "Hoa cỏ": ["Dịu dàng", "Thanh nhã", "Lãng mạn"],
  "Trà & Khói": ["Tĩnh lặng", "Sâu lắng", "Thiền định"],
  "Thảo mộc": ["Thư thái", "Cân bằng", "Bình yên"],
  "Gỗ": ["Vững chãi", "Ấm áp", "Trầm tĩnh"],
  "Ngọt ấm": ["Gần gũi", "Ôm ấp", "Ngọt ngào"],
  "Da & Khói": ["Bí ẩn", "Khí chất", "Nội lực"],
};

const FAMILY_GIFT_MEANINGS: Record<ScentFamily, string> = {
  "Cam chanh":
    "Phù hợp tặng cho những khởi đầu mới — như một lời chúc ngày mai luôn sáng trong và nhẹ bước.",
  "Cay ấm":
    "Món quà tiếp thêm khí chất cho người sắp bước vào chặng đường lớn cần sự tự tin và quyết đoán.",
  "Tươi mát":
    "Tặng người luôn bận rộn một khoảng thở trong lành, để mỗi lần xịt là một lần buông bỏ áp lực.",
  "Xanh mộc":
    "Dành cho tâm hồn yêu sự chân thật và thiên nhiên — giản dị, tinh tế và không phô trương.",
  "Hoa cỏ":
    "Một lời nhắn dịu dàng dành cho người bạn trân quý, lưu lại sự mềm mại và nét duyên rất riêng.",
  "Trà & Khói":
    "Tặng người hay thức khuya hoặc có chiều sâu nội tâm — thay cho một cái ngồi im lặng đầy thấu hiểu.",
  "Thảo mộc":
    "Như một lời chúc ngủ ngon và bình an, giúp người nhận tìm lại nhịp thở êm ái giữa phố thị.",
  "Gỗ": "Món quà của sự tin cậy và chở che — để người nhận luôn cảm thấy có một chốn vững vàng để trở về.",
  "Ngọt ấm":
    "Thay cho một cái ôm dài trong những ngày trở gió, gói trọn sự ấm áp và gần gũi khó nói thành lời.",
  "Da & Khói":
    "Dành tặng cá tính độc lập và sâu sắc — một dấu ấn kín đáo nhưng đủ sức ở lại thật lâu trong ký ức.",
};

export function analyzeFormula(
  items: FormulaItem[],
  concentration: Concentration
): ScentAnalysis {
  const validItems = items.filter((i) => i.percent > 0);

  const layers: Record<ScentLayer, LayerBreakdown> = {
    top: { layer: "top", totalPercent: 0, notes: [] },
    heart: { layer: "heart", totalPercent: 0, notes: [] },
    base: { layer: "base", totalPercent: 0, notes: [] },
  };

  const familyWeightMap = new Map<ScentFamily, number>();
  let totalWeight = 0;
  let totalPercent = 0;

  for (const item of validItems) {
    const ing = getIngredient(item.symbol);
    layers[ing.layer].totalPercent += item.percent;
    layers[ing.layer].notes.push({ ingredient: ing, percent: item.percent });

    const effectiveWeight = item.percent * ing.intensity;
    totalWeight += effectiveWeight;
    totalPercent += item.percent;
    familyWeightMap.set(
      ing.family,
      (familyWeightMap.get(ing.family) ?? 0) + effectiveWeight
    );
  }

  const familyWeights: FamilyWeight[] = Array.from(familyWeightMap.entries())
    .map(([family, weight]) => ({
      family,
      weight,
      share: totalWeight > 0 ? Math.round((weight / totalWeight) * 100) : 0,
    }))
    .sort((a, b) => b.weight - a.weight);

  const dominantFamily: ScentFamily = familyWeights[0]?.family ?? "Gỗ";
  const accentFamily: ScentFamily | null = familyWeights[1]?.family ?? null;

  // Lookup rich imagery description
  let resemblesText = SINGLE_FAMILY_DESCRIPTIONS[dominantFamily];
  if (accentFamily) {
    const pairKey: FamilyPairKey = `${dominantFamily}|${accentFamily}`;
    const reverseKey: FamilyPairKey = `${accentFamily}|${dominantFamily}`;
    resemblesText =
      PAIR_DESCRIPTIONS[pairKey] ??
      PAIR_DESCRIPTIONS[reverseKey] ??
      `${SINGLE_FAMILY_DESCRIPTIONS[dominantFamily]} Điểm xuyết thêm sắc thái ${accentFamily.toLowerCase()} tạo chiều sâu bất ngờ.`;
  }

  // Build 3-4 mood chips
  const chipsSet = new Set<string>();
  for (const chip of FAMILY_MOODS[dominantFamily].slice(0, 2)) {
    chipsSet.add(chip);
  }
  if (accentFamily) {
    for (const chip of FAMILY_MOODS[accentFamily].slice(0, 2)) {
      chipsSet.add(chip);
    }
  } else {
    chipsSet.add(FAMILY_MOODS[dominantFamily][2]);
  }
  if (concentration === "Extrait") chipsSet.add("Lưu luyến");
  if (concentration === "EDT") chipsSet.add("Thoáng nhẹ");

  const moodChips = Array.from(chipsSet).slice(0, 4);

  // Gift meaning
  const baseGift = FAMILY_GIFT_MEANINGS[dominantFamily];
  const concTail =
    concentration === "Extrait"
      ? " Ở nồng độ Extrait, mùi hương ôm sát da và giữ kỷ niệm bền bỉ suốt cả đêm."
      : concentration === "EDT"
        ? " Ở nồng độ EDT, hương tỏa nhẹ nhàng nên rất dễ tặng mà không lo quá nồng."
        : "";
  const giftSuggestion = `${baseGift}${concTail}`;

  // Weighted average intensity
  const weightedIntensity =
    totalPercent > 0 ? Number((totalWeight / totalPercent).toFixed(1)) : 6;

  // Smart Perfumer Feedback
  const perfumerFeedback: string[] = [];
  const topPct = layers.top.totalPercent;
  const heartPct = layers.heart.totalPercent;
  const basePct = layers.base.totalPercent;

  if (topPct === 0) {
    perfumerFeedback.push(
      "Công thức đang mở đầu hơi trầm và trực diện. Hãy thử thêm 15–20% nhóm Cam chanh (Bg, Yz) hoặc Lá Sung Xanh (Fg) để tạo độ bay bổng lúc mới xịt."
    );
  } else if (topPct > 55) {
    perfumerFeedback.push(
      "Tỷ lệ Hương đầu khá cao giúp chai nước hoa cực kỳ sảng khoái, nhưng hương sẽ bay nhanh hơn. Bạn có thể tăng Hương cuối lên 25–30% để bám tỏa tốt hơn."
    );
  }

  if (basePct === 0) {
    perfumerFeedback.push(
      "Chưa có Hương cuối làm mỏ neo lưu hương. Thêm Gỗ Tuyết Tùng (Cd), Đàn Hương (Sw) hoặc Hổ Phách (Am) sẽ giúp mùi hương đằm lại và bền trên da hơn nhiều."
    );
  } else if (basePct > 65) {
    perfumerFeedback.push(
      "Nền Hương cuối rất dày và ấm. Nếu muốn dùng thoải mái vào ban ngày, hãy thử bấm «Cân bằng tự động» hoặc chuyển sang nồng độ EDT."
    );
  }

  if (heartPct === 0 && topPct > 0 && basePct > 0) {
    perfumerFeedback.push(
      "Hương đầu và Hương cuối đang thiếu cầu nối ở tầng giữa. Thêm Trà Đen (Bt), Hoa Nhài (Js) hoặc Diên Vĩ (Ir) sẽ giúp các tầng chuyển tiếp mượt mà hơn."
    );
  }

  const heavyNotes = validItems.filter(
    (i) => getIngredient(i.symbol).intensity >= 9
  );
  const heavyPercent = heavyNotes.reduce((sum, i) => sum + i.percent, 0);
  if (heavyNotes.length >= 2 && heavyPercent >= 45) {
    perfumerFeedback.push(
      "Tổ hợp này tập trung nhiều nguyên liệu đậm độ 9 (Vanilla, Da thuộc, Hổ phách) nên bám tỏa rất mạnh — lý tưởng cho buổi tối, thời tiết mát hoặc chọn nồng độ EDT để dễ dùng hơn."
    );
  }

  if (
    perfumerFeedback.length === 0 &&
    topPct >= 15 &&
    topPct <= 35 &&
    heartPct >= 30 &&
    heartPct <= 55 &&
    basePct >= 20 &&
    basePct <= 45
  ) {
    perfumerFeedback.push(
      "Cấu trúc 3 tầng hương đạt tỷ lệ vàng cổ điển của nghệ thuật điều hương: mở đầu sáng rõ, tầng giữa tròn đầy và hậu vị bám da tinh tế."
    );
  } else if (perfumerFeedback.length === 0) {
    perfumerFeedback.push(
      "Công thức có cá tính rõ nét và hài hòa. Bạn có thể tinh chỉnh thêm ±5% ở từng thanh trượt để nhấn mạnh sắc thái mình yêu thích nhất."
    );
  }

  // Balance score (0-100)
  const topDiff = Math.abs(topPct - 20);
  const heartDiff = Math.abs(heartPct - 50);
  const baseDiff = Math.abs(basePct - 30);
  const rawScore = 100 - (topDiff + heartDiff + baseDiff) * 0.65;
  const balanceScore = Math.max(42, Math.min(99, Math.round(rawScore)));

  return {
    layers,
    familyWeights,
    dominantFamily,
    accentFamily,
    resemblesText,
    moodChips,
    giftSuggestion,
    perfumerFeedback,
    balanceScore,
    weightedIntensity,
  };
}

/**
 * Auto-balances selected items to the golden perfume pyramid (~20% Top, ~50% Heart, ~30% Base).
 * Redistributes proportionally if a layer has no selected ingredients. Total is always exactly 100.
 */
export function autoBalanceFormula(items: FormulaItem[]): FormulaItem[] {
  if (items.length === 0) return [];
  if (items.length === 1) return [{ ...items[0], percent: 100 }];

  const byLayer: Record<ScentLayer, FormulaItem[]> = {
    top: [],
    heart: [],
    base: [],
  };

  for (const item of items) {
    byLayer[getIngredient(item.symbol).layer].push(item);
  }

  const idealTargets: Record<ScentLayer, number> = {
    top: byLayer.top.length > 0 ? 20 : 0,
    heart: byLayer.heart.length > 0 ? 50 : 0,
    base: byLayer.base.length > 0 ? 30 : 0,
  };

  const targetSum = idealTargets.top + idealTargets.heart + idealTargets.base;
  const rawPercents = new Map<IngredientSymbol, number>();

  (["top", "heart", "base"] as ScentLayer[]).forEach((layer) => {
    const group = byLayer[layer];
    if (group.length === 0) return;
    const layerShare = (idealTargets[layer] / targetSum) * 100;
    const perItem = layerShare / group.length;
    for (const item of group) {
      rawPercents.set(item.symbol, perItem);
    }
  });

  // Round to integers summing cleanly to 100
  const floored = items.map((item) => {
    const exact = rawPercents.get(item.symbol) ?? 0;
    const floor = Math.max(5, Math.floor(exact));
    return {
      symbol: item.symbol,
      floor,
      frac: exact - Math.floor(exact),
    };
  });

  let sum = floored.reduce((acc, x) => acc + x.floor, 0);
  const sortedByFrac = [...floored].sort((a, b) => b.frac - a.frac);

  let idx = 0;
  while (sum < 100) {
    sortedByFrac[idx % sortedByFrac.length].floor += 1;
    sum += 1;
    idx += 1;
  }
  while (sum > 100) {
    const candidate = sortedByFrac.find((x) => x.floor > 5);
    if (!candidate) break;
    candidate.floor -= 1;
    sum -= 1;
  }

  const finalMap = new Map(floored.map((x) => [x.symbol, x.floor]));
  return items.map((item) => ({
    symbol: item.symbol,
    percent: finalMap.get(item.symbol) ?? item.percent,
  }));
}

/**
 * Rebalances percentages when a single slider is dragged so total always equals 100.
 * Enforces a minimum of 5% per selected ingredient.
 */
export function rebalanceOnSliderChange(
  items: FormulaItem[],
  targetSymbol: IngredientSymbol,
  requestedPercent: number
): FormulaItem[] {
  if (items.length <= 1) {
    return items.map((i) => ({ ...i, percent: 100 }));
  }

  const minPerItem = 5;
  const maxAllowed = 100 - minPerItem * (items.length - 1);
  const clampedTarget = Math.max(
    minPerItem,
    Math.min(maxAllowed, Math.round(requestedPercent))
  );

  const remaining = 100 - clampedTarget;
  const others = items.filter((i) => i.symbol !== targetSymbol);
  const othersSum = others.reduce((sum, i) => sum + i.percent, 0);

  const distributed = others.map((item) => {
    const ratio = othersSum > 0 ? item.percent / othersSum : 1 / others.length;
    const exact = remaining * ratio;
    return {
      symbol: item.symbol,
      val: Math.max(minPerItem, Math.floor(exact)),
      frac: exact - Math.floor(exact),
    };
  });

  let sumOthers = distributed.reduce((sum, d) => sum + d.val, 0);
  const byFracDesc = [...distributed].sort((a, b) => b.frac - a.frac);
  const byValDesc = [...distributed].sort((a, b) => b.val - a.val);

  let guard = 0;
  while (sumOthers < remaining && guard < 200) {
    byFracDesc[guard % byFracDesc.length].val += 1;
    sumOthers += 1;
    guard += 1;
  }
  guard = 0;
  while (sumOthers > remaining && guard < 200) {
    const candidate = byValDesc.find((d) => d.val > minPerItem);
    if (!candidate) break;
    candidate.val -= 1;
    sumOthers -= 1;
    guard += 1;
  }

  const resultMap = new Map<IngredientSymbol, number>([
    [targetSymbol, clampedTarget],
    ...distributed.map((d) => [d.symbol, d.val] as [IngredientSymbol, number]),
  ]);

  return items.map((item) => ({
    symbol: item.symbol,
    percent: resultMap.get(item.symbol) ?? item.percent,
  }));
}

export interface QuizAnswers {
  recipient: "self" | "lover" | "friend";
  personality: "calm" | "fresh" | "warm" | "mysterious";
  occasion: "day" | "night" | "rain";
}

export interface QuizRecommendation {
  items: FormulaItem[];
  concentration: Concentration;
  title: string;
  perfumerNote: string;
}

export function generateQuizRecommendation(
  answers: QuizAnswers
): QuizRecommendation {
  const { recipient, personality, occasion } = answers;

  const recipientLabel =
    recipient === "self"
      ? "chính bạn"
      : recipient === "lover"
        ? "người thương"
        : "người bạn đồng hành";

  let items: FormulaItem[];
  let concentration: Concentration = "EDP";
  let title = "Bản Phác Thảo Riêng";
  let storyCore = "";

  if (personality === "calm") {
    if (occasion === "rain") {
      items = [
        { symbol: "Fg", percent: 20 },
        { symbol: "Bt", percent: 35 },
        { symbol: "Lv", percent: 15 },
        { symbol: "Cd", percent: 30 },
      ];
      concentration = "EDP";
      title = "Hiên Mưa Tĩnh Lặng";
      storyCore =
        "lá sung xanh ướt mưa kết hợp trà đen hun khói, oải hương dịu nhẹ và gỗ tuyết tùng vững chãi";
    } else if (occasion === "day") {
      items = [
        { symbol: "Bg", percent: 25 },
        { symbol: "Bt", percent: 35 },
        { symbol: "Ir", percent: 15 },
        { symbol: "Sw", percent: 25 },
      ];
      concentration = "EDT";
      title = "Trà Sớm Phấn Mịn";
      storyCore =
        "cam Bergamot thanh sáng mở lối cho trà đen trầm ấm, phấn diên vĩ và đàn hương kem sạch sẽ";
    } else {
      items = [
        { symbol: "Fg", percent: 15 },
        { symbol: "Bt", percent: 40 },
        { symbol: "Sw", percent: 20 },
        { symbol: "Am", percent: 25 },
      ];
      concentration = "Extrait";
      title = "Trầm Trà Đêm Khuya";
      storyCore =
        "trà đen hun khói sâu lắng, đàn hương êm và nhựa hổ phách trầm giữ trọn không gian riêng tư";
    }
  } else if (personality === "fresh") {
    if (occasion === "day") {
      items = [
        { symbol: "Bg", percent: 30 },
        { symbol: "Yz", percent: 20 },
        { symbol: "Mt", percent: 15 },
        { symbol: "Cd", percent: 35 },
      ];
      concentration = "EDT";
      title = "Gió Sớm Rừng Thông";
      storyCore =
        "cam Bergamot, quýt Yuzu và bạc hà rừng giòn tan, neo lại trên nền gỗ tuyết tùng trong trẻo";
    } else if (occasion === "rain") {
      items = [
        { symbol: "Yz", percent: 25 },
        { symbol: "Fg", percent: 25 },
        { symbol: "Lv", percent: 25 },
        { symbol: "Sw", percent: 25 },
      ];
      concentration = "EDP";
      title = "Vườn Sương Sau Mưa";
      storyCore =
        "quýt Yuzu và lá sung xanh mát lành hòa cùng oải hương khô và lớp đàn hương mềm mại";
    } else {
      items = [
        { symbol: "Bg", percent: 25 },
        { symbol: "Pp", percent: 15 },
        { symbol: "Js", percent: 35 },
        { symbol: "Sw", percent: 25 },
      ];
      concentration = "EDP";
      title = "Ánh Trăng Trên Hồ";
      storyCore =
        "sự phóng khoáng của Bergamot điểm chút tiêu hồng sắc sảo, nâng đỡ cánh nhài đêm tinh khôi";
    }
  } else if (personality === "warm") {
    if (occasion === "night") {
      items = [
        { symbol: "Rs", percent: 25 },
        { symbol: "Ir", percent: 20 },
        { symbol: "Vn", percent: 35 },
        { symbol: "Am", percent: 20 },
      ];
      concentration = "Extrait";
      title = "Lụa Ấm Đêm Thu";
      storyCore =
        "hồng Damask nhung mịn, phấn diên vĩ hòa quyện vanilla đậu tonka và hổ phách ấm nồng";
    } else if (occasion === "day") {
      items = [
        { symbol: "Bg", percent: 20 },
        { symbol: "Rs", percent: 30 },
        { symbol: "Sw", percent: 30 },
        { symbol: "Vn", percent: 20 },
      ];
      concentration = "EDP";
      title = "Nắng Nhẹ Vải Lanh";
      storyCore =
        "cam Bergamot dịu sáng dẫn vào đóa hồng Damask, đàn hương kem và một chạm vanilla vừa đủ";
    } else {
      items = [
        { symbol: "Lv", percent: 20 },
        { symbol: "Bt", percent: 25 },
        { symbol: "Sw", percent: 25 },
        { symbol: "Vn", percent: 30 },
      ];
      concentration = "EDP";
      title = "Chăn Len Ngày Mưa";
      storyCore =
        "oải hương thư giãn, trà đen ấm áp cùng đàn hương và vanilla như một cái ôm vỗ về";
    }
  } else {
    // mysterious
    if (occasion === "night") {
      items = [
        { symbol: "Pp", percent: 15 },
        { symbol: "Js", percent: 25 },
        { symbol: "Lt", percent: 30 },
        { symbol: "Am", percent: 30 },
      ];
      concentration = "Extrait";
      title = "Bóng Đêm Nhung Đen";
      storyCore =
        "tiêu hồng sắc sảo và hoa nhài đêm nở muộn trên nền da thuộc mềm cùng hổ phách trầm sâu";
    } else if (occasion === "day") {
      items = [
        { symbol: "Pp", percent: 20 },
        { symbol: "Ir", percent: 30 },
        { symbol: "Cd", percent: 25 },
        { symbol: "Lt", percent: 25 },
      ];
      concentration = "EDP";
      title = "Bản Lĩnh Kín Đáo";
      storyCore =
        "tiêu hồng mở màn dứt khoát, dịu lại nhờ diên vĩ phấn rồi khẳng định chiều sâu với tuyết tùng và da thuộc";
    } else {
      items = [
        { symbol: "Pp", percent: 15 },
        { symbol: "Bt", percent: 35 },
        { symbol: "Lt", percent: 25 },
        { symbol: "Am", percent: 25 },
      ];
      concentration = "Extrait";
      title = "Khói Đêm Cửa Sổ";
      storyCore =
        "trà đen hun khói quyện da thuộc mềm và nhựa hổ phách — trầm mặc, bí ẩn và đầy nội lực";
    }
  }

  return {
    items,
    concentration,
    title,
    perfumerNote: `Chủ quầy Grenouille gợi ý bản phối dành cho ${recipientLabel}: ${storyCore}. Bạn có thể kéo các thanh trượt bên dưới để gia giảm đúng theo trực giác của riêng mình.`,
  };
}
