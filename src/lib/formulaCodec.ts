import { INGREDIENT_MAP, IngredientSymbol } from "@/data/ingredients";
import { Concentration, FormulaItem } from "@/data/signatureScents";

export interface GiftFormulaPayload {
  /** Scent name */
  n: string;
  /** Recipient / Owner */
  r: string;
  /** Personal message */
  m: string;
  /** Concentration */
  c: Concentration;
  /** Ingredients list */
  i: Array<{ s: IngredientSymbol; p: number }>;
  /** Formula code e.g. GRN-84A2 */
  k: string;
  /** Date string e.g. 17/12/2026 */
  d: string;
}

export interface DecodedGiftFormula {
  scentName: string;
  recipient: string;
  message: string;
  concentration: Concentration;
  items: FormulaItem[];
  formulaCode: string;
  createdDate: string;
}

/**
 * Generates a deterministic aesthetic formula code (e.g. GRN-84A2)
 * based on ingredients and concentration.
 */
export function generateFormulaCode(
  items: FormulaItem[],
  concentration: Concentration
): string {
  const sig =
    concentration +
    "|" +
    [...items]
      .sort((a, b) => a.symbol.localeCompare(b.symbol))
      .map((x) => `${x.symbol}:${x.percent}`)
      .join(",");

  let hash = 2166136261;
  for (let i = 0; i < sig.length; i++) {
    hash ^= sig.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const hex = (hash >>> 0).toString(16).toUpperCase().padStart(8, "0");
  return `GRN-${hex.slice(0, 4)}`;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  const base64 =
    typeof btoa === "function"
      ? btoa(binary)
      : Buffer.from(bytes).toString("base64");
  return base64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlToBytes(str: string): Uint8Array {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4 !== 0) {
    base64 += "=";
  }
  if (typeof atob === "function") {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(base64, "base64"));
}

export function encodeGiftFormula(data: DecodedGiftFormula): string {
  const payload: GiftFormulaPayload = {
    n: data.scentName.trim() || "Không Tên",
    r: data.recipient.trim() || "Người Trân Quý",
    m:
      data.message.trim() ||
      "Một khoảng hương riêng dành tặng những ngày thật bình yên.",
    c: data.concentration,
    i: data.items.map((x) => ({ s: x.symbol, p: x.percent })),
    k: data.formulaCode,
    d: data.createdDate,
  };

  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  return bytesToBase64Url(bytes);
}

export function decodeGiftFormula(code: string): DecodedGiftFormula | null {
  try {
    const clean = decodeURIComponent(code).trim();
    if (!clean) return null;
    const bytes = base64UrlToBytes(clean);
    const json = new TextDecoder().decode(bytes);
    const parsed = JSON.parse(json) as Partial<GiftFormulaPayload>;

    if (!parsed || !Array.isArray(parsed.i) || parsed.i.length === 0) {
      return null;
    }

    const validConcentrations: Concentration[] = ["EDT", "EDP", "Extrait"];
    const concentration: Concentration = validConcentrations.includes(
      parsed.c as Concentration
    )
      ? (parsed.c as Concentration)
      : "EDP";

    const items: FormulaItem[] = parsed.i
      .filter(
        (x): x is { s: IngredientSymbol; p: number } =>
          Boolean(x) &&
          typeof x.s === "string" &&
          x.s in INGREDIENT_MAP &&
          typeof x.p === "number" &&
          x.p > 0
      )
      .map((x) => ({ symbol: x.s, percent: Math.round(x.p) }));

    if (items.length === 0) return null;

    return {
      scentName:
        typeof parsed.n === "string" && parsed.n.trim()
          ? parsed.n.trim()
          : "Bản Pha Chế Riêng",
      recipient:
        typeof parsed.r === "string" && parsed.r.trim()
          ? parsed.r.trim()
          : "Bạn",
      message:
        typeof parsed.m === "string" && parsed.m.trim()
          ? parsed.m.trim()
          : "Một mùi hương được lưu giữ dành riêng cho bạn.",
      concentration,
      items,
      formulaCode:
        typeof parsed.k === "string" && parsed.k.trim()
          ? parsed.k.trim()
          : generateFormulaCode(items, concentration),
      createdDate:
        typeof parsed.d === "string" && parsed.d.trim()
          ? parsed.d.trim()
          : new Date().toLocaleDateString("vi-VN"),
    };
  } catch {
    return null;
  }
}

export function formatTodayVN(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, "0");
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const yyyy = now.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}
