"use client";

import { create } from "zustand";
import { getIngredient, IngredientSymbol } from "@/data/ingredients";
import { Concentration, FormulaItem } from "@/data/signatureScents";
import {
  autoBalanceFormula,
  rebalanceOnSliderChange,
} from "@/lib/scentEngine";
import {
  playAutoBalanceChime,
  playConcentrationPulse,
  playGlassTing,
} from "@/lib/sound";

export interface CustomLabelData {
  scentName: string;
  recipient: string;
  message: string;
  bottleSize: 10 | 30 | 50;
}

interface LabState {
  items: FormulaItem[];
  concentration: Concentration;
  soundEnabled: boolean;
  perfumerBanner: string | null;
  limitWarning: string | null;
  labelData: CustomLabelData;
  isPackagingOpen: boolean;

  toggleIngredient: (symbol: IngredientSymbol) => void;
  setPercent: (symbol: IngredientSymbol, percent: number) => void;
  autoBalance: () => void;
  setConcentration: (concentration: Concentration) => void;
  toggleSound: () => void;
  loadFormula: (payload: {
    items: FormulaItem[];
    concentration: Concentration;
    scentName?: string;
    perfumerBanner?: string | null;
  }) => void;
  updateLabelData: (partial: Partial<CustomLabelData>) => void;
  setPackagingOpen: (open: boolean) => void;
  clearPerfumerBanner: () => void;
}

const DEFAULT_ITEMS: FormulaItem[] = [
  { symbol: "Fg", percent: 25 },
  { symbol: "Bt", percent: 40 },
  { symbol: "Cd", percent: 35 },
];

export const useLabStore = create<LabState>((set, get) => ({
  items: DEFAULT_ITEMS,
  concentration: "EDP",
  soundEnabled: false,
  perfumerBanner: null,
  limitWarning: null,
  labelData: {
    scentName: "Mưa Đặng Thai Mai",
    recipient: "Cho Minh Anh",
    message: "Chúc cậu luôn bình yên",
    bottleSize: 30,
  },
  isPackagingOpen: false,

  toggleIngredient: (symbol) => {
    const { items, soundEnabled } = get();
    const exists = items.some((i) => i.symbol === symbol);

    if (exists) {
      if (items.length <= 2) {
        set({
          limitWarning: "Một công thức cần tối thiểu 2 nguyên tố mùi hương.",
        });
        return;
      }
      const remaining = items.filter((i) => i.symbol !== symbol);
      const totalRem = remaining.reduce((sum, x) => sum + x.percent, 0);
      // Proportionally rescale remaining to 100
      let running = 0;
      const rescaled = remaining.map((item, idx) => {
        if (idx === remaining.length - 1) {
          return { ...item, percent: Math.max(5, 100 - running) };
        }
        const pct = Math.max(5, Math.round((item.percent / totalRem) * 100));
        running += pct;
        return { ...item, percent: pct };
      });
      if (soundEnabled) {
        playGlassTing("remove", getIngredient(symbol).atomicNumber);
      }
      set({ items: rescaled, limitWarning: null });
    } else {
      if (items.length >= 5) {
        set({
          limitWarning:
            "Giới hạn tối đa 5 nguyên tố để giữ cấu trúc mùi hương trong trẻo và không bị đục.",
        });
        return;
      }
      const newShare = Math.round(100 / (items.length + 1));
      const scaleFactor = (100 - newShare) / 100;
      let running = newShare;
      const updatedExisting = items.map((item, idx) => {
        if (idx === items.length - 1) {
          return { ...item, percent: Math.max(5, 100 - running) };
        }
        const pct = Math.max(5, Math.round(item.percent * scaleFactor));
        running += pct;
        return { ...item, percent: pct };
      });
      if (soundEnabled) {
        playGlassTing("add", getIngredient(symbol).atomicNumber);
      }
      set({
        items: [...updatedExisting, { symbol, percent: newShare }],
        limitWarning: null,
      });
    }
  },

  setPercent: (symbol, percent) => {
    const { items } = get();
    const next = rebalanceOnSliderChange(items, symbol, percent);
    set({ items: next, limitWarning: null });
  },

  autoBalance: () => {
    const { items, soundEnabled } = get();
    const balanced = autoBalanceFormula(items);
    if (soundEnabled) {
      playAutoBalanceChime();
    }
    set({ items: balanced, limitWarning: null });
  },

  setConcentration: (concentration) => {
    const { soundEnabled } = get();
    if (soundEnabled) {
      playConcentrationPulse(concentration);
    }
    set({ concentration });
  },

  toggleSound: () => {
    const next = !get().soundEnabled;
    if (next) {
      playGlassTing("add", 2);
    }
    set({ soundEnabled: next });
  },

  loadFormula: ({ items, concentration, scentName, perfumerBanner }) => {
    const { soundEnabled, labelData } = get();
    if (soundEnabled) {
      playAutoBalanceChime();
    }
    set({
      items,
      concentration,
      perfumerBanner: perfumerBanner ?? null,
      limitWarning: null,
      labelData: scentName
        ? { ...labelData, scentName }
        : labelData,
    });
  },

  updateLabelData: (partial) =>
    set((state) => ({
      labelData: { ...state.labelData, ...partial },
    })),

  setPackagingOpen: (open) => set({ isPackagingOpen: open }),

  clearPerfumerBanner: () => set({ perfumerBanner: null }),
}));
