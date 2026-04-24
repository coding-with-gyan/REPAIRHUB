import { create } from "zustand";

export interface SellListing {
  id: string;
  sellerName: string;
  sellerEmail: string;
  sellerPhone: string;
  brand: string;
  model: string;
  storage: string;
  imei: string;
  condition: "excellent" | "good" | "fair" | "poor";
  askingPrice: number;
  description: string;
  status: "pending" | "reviewed" | "offer_made" | "accepted" | "rejected";
  adminOffer: number;
  createdAt: string;
  images: string[];
}

export const validateIMEI = (imei: string): boolean => {
  if (!/^\d{15}$/.test(imei)) return false;
  let sum = 0;
  for (let i = 0; i < 15; i++) {
    let digit = parseInt(imei[i]);
    if (i % 2 === 1) { digit *= 2; if (digit > 9) digit -= 9; }
    sum += digit;
  }
  return sum % 10 === 0;
};

const blacklistedIMEIs = new Set(["123456789012345", "000000000000000", "111111111111111"]);
export const checkIMEIBlacklist = (imei: string): boolean => blacklistedIMEIs.has(imei);

const KEY = "repairhub_sell";
const load = (): SellListing[] => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
const save = (d: SellListing[]) => localStorage.setItem(KEY, JSON.stringify(d));

interface SellState {
  listings: SellListing[];
  loading: boolean;
  fetchListings: () => () => void;
  addListing: (listing: Omit<SellListing, "id">) => Promise<string>;
  updateStatus: (id: string, status: SellListing["status"]) => Promise<void>;
  makeOffer: (id: string, offer: number) => Promise<void>;
  blacklistIMEI: (imei: string) => void;
  acceptOffer: (id: string) => Promise<void>;
  rejectOffer: (id: string) => Promise<void>;
}

export const useSellStore = create<SellState>((set, get) => ({
  listings: load(),
  loading: false,

  fetchListings: () => { set({ listings: load() }); return () => {}; },

  addListing: async (listing) => {
    const id = `SELL-${Date.now()}`;
    const updated = [{ ...listing, id }, ...get().listings];
    save(updated);
    set({ listings: updated });
    return id;
  },

  updateStatus: async (id, status) => {
    const updated = get().listings.map((l) => l.id === id ? { ...l, status } : l);
    save(updated); set({ listings: updated });
  },

  makeOffer: async (id, offer) => {
    const updated = get().listings.map((l) => l.id === id ? { ...l, adminOffer: offer, status: "offer_made" as const } : l);
    save(updated); set({ listings: updated });
  },

  blacklistIMEI: (imei) => { blacklistedIMEIs.add(imei); },

  acceptOffer: async (id) => {
    const updated = get().listings.map((l) => l.id === id ? { ...l, status: "accepted" as const } : l);
    save(updated); set({ listings: updated });
  },

  rejectOffer: async (id) => {
    const updated = get().listings.map((l) => l.id === id ? { ...l, status: "rejected" as const } : l);
    save(updated); set({ listings: updated });
  },
}));
