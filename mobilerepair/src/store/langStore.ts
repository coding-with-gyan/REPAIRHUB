import { create } from "zustand";
import i18n from "@/lib/i18n";

export type Lang = "en" | "hi";

interface LangState {
  lang: Lang;
  bannerDismissed: boolean;
  setLang: (lang: Lang) => void;
  dismissBanner: () => void;
  t: (key: string) => string;
}

export const useLangStore = create<LangState>((set, get) => ({
  lang: "en",
  bannerDismissed: false,

  setLang: (lang) => {
    i18n.changeLanguage(lang);
    set({ lang });
  },

  dismissBanner: () => set({ bannerDismissed: true }),

  t: (key) => i18n.t(key),
}));
