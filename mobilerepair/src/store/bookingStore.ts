import { create } from "zustand";

export type BookingStep = 1 | 2 | 3 | 4 | 5;

export interface UserInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  preferredContact: "whatsapp" | "telegram" | "email" | "sms";
}

export interface DeviceInfo {
  brand: string;
  model: string;
  condition: string;
}

export interface ProblemInfo {
  type: string;
  description: string;
  severity: string;
}

export interface ScheduleInfo {
  date: string;
  time: string;
}

interface BookingState {
  currentStep: BookingStep;
  userInfo: UserInfo;
  deviceInfo: DeviceInfo;
  problemInfo: ProblemInfo;
  scheduleInfo: ScheduleInfo;
  estimatedCost: number;
  
  setStep: (step: BookingStep) => void;
  setUserInfo: (info: Partial<UserInfo>) => void;
  setDeviceInfo: (info: Partial<DeviceInfo>) => void;
  setProblemInfo: (info: Partial<ProblemInfo>) => void;
  setScheduleInfo: (info: Partial<ScheduleInfo>) => void;
  calculateEstimate: () => void;
  resetBooking: () => void;
}

const initialUserInfo: UserInfo = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  preferredContact: "whatsapp",
};

const initialDeviceInfo: DeviceInfo = {
  brand: "",
  model: "",
  condition: "",
};

const initialProblemInfo: ProblemInfo = {
  type: "",
  description: "",
  severity: "",
};

const initialScheduleInfo: ScheduleInfo = {
  date: "",
  time: "",
};

const basePrices: Record<string, number> = {
  "Screen Damage":   1299,
  "Battery Issues":   499,
  "Camera Problems":  649,
  "Water Damage":    1499,
  "Software Issues":    0,
  "Other":            599,
};

const labourCosts: Record<string, number> = {
  "Screen Damage":   400,
  "Battery Issues":  200,
  "Camera Problems": 250,
  "Water Damage":    600,
  "Software Issues": 499,
  "Other":           300,
};

const brandPremiums: Record<string, number> = {
  "Apple":   500,
  "Samsung": 200,
  "Google":  300,
  "OnePlus": 100,
  "Xiaomi":    0,
  "Other":     0,
};

const severityExtras: Record<string, number> = {
  "minor":    0,
  "moderate": 100,
  "severe":   250,
  "critical": 400,
};

const conditionDiscounts: Record<string, number> = {
  "excellent":   0,
  "good":        0,
  "fair":       50,
  "poor":      100,
};

export const useBookingStore = create<BookingState>((set, get) => ({
  currentStep: 1,
  userInfo: initialUserInfo,
  deviceInfo: initialDeviceInfo,
  problemInfo: initialProblemInfo,
  scheduleInfo: initialScheduleInfo,
  estimatedCost: 0,

  setStep: (step) => set({ currentStep: step }),

  setUserInfo: (info) =>
    set((state) => ({ userInfo: { ...state.userInfo, ...info } })),

  setDeviceInfo: (info) =>
    set((state) => ({ deviceInfo: { ...state.deviceInfo, ...info } })),

  setProblemInfo: (info) =>
    set((state) => ({ problemInfo: { ...state.problemInfo, ...info } })),

  setScheduleInfo: (info) =>
    set((state) => ({ scheduleInfo: { ...state.scheduleInfo, ...info } })),

  calculateEstimate: () => {
    const { deviceInfo, problemInfo } = get();
    const parts   = basePrices[problemInfo.type]       ?? 599;
    const labour  = labourCosts[problemInfo.type]      ?? 300;
    const premium = brandPremiums[deviceInfo.brand]    ?? 0;
    const sevExtra = severityExtras[problemInfo.severity] ?? 0;
    const condDisc = conditionDiscounts[deviceInfo.condition] ?? 0;
    const subtotal = parts + labour + premium + sevExtra - condDisc;
    const gst = Math.round(subtotal * 0.18);
    set({ estimatedCost: subtotal + gst });
  },

  resetBooking: () =>
    set({
      currentStep: 1,
      userInfo: initialUserInfo,
      deviceInfo: initialDeviceInfo,
      problemInfo: initialProblemInfo,
      scheduleInfo: initialScheduleInfo,
      estimatedCost: 0,
    }),
}));
