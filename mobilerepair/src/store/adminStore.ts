import { create } from "zustand";

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  device: string;
  brand: string;
  issue: string;
  description: string;
  status: "pending" | "confirmed" | "in_progress" | "ready" | "completed" | "cancelled";
  estimatedCost: number;
  actualCost: number;
  scheduledDate: string;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalBookings: number;
  totalSpent: number;
  lastVisit: string;
}

const KEY = "repairhub_bookings";
const load = (): Booking[] => { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } };
const save = (d: Booking[]) => localStorage.setItem(KEY, JSON.stringify(d));

interface AdminState {
  isAuthenticated: boolean;
  bookings: Booking[];
  customers: Customer[];
  login: (email: string, password: string) => boolean;
  logout: () => void;
  fetchBookings: () => () => void;
  updateBookingStatus: (id: string, status: Booking["status"]) => Promise<void>;
  updateBookingCost: (id: string, cost: number) => Promise<void>;
  addBooking: (booking: Omit<Booking, "id">) => Promise<void>;
}

const mockCustomers: Customer[] = [
  { id: "C001", name: "John Doe",       email: "john@example.com",  phone: "+1-234-567-8901", totalBookings: 3, totalSpent: 327, lastVisit: "2024-01-15" },
  { id: "C002", name: "Jane Smith",     email: "jane@example.com",  phone: "+1-234-567-8902", totalBookings: 1, totalSpent: 79,  lastVisit: "2024-01-18" },
  { id: "C003", name: "Mike Johnson",   email: "mike@example.com",  phone: "+1-234-567-8903", totalBookings: 2, totalSpent: 198, lastVisit: "2024-01-20" },
  { id: "C004", name: "Sarah Williams", email: "sarah@example.com", phone: "+1-234-567-8904", totalBookings: 4, totalSpent: 456, lastVisit: "2024-01-10" },
];

export const useAdminStore = create<AdminState>((set, get) => ({
  isAuthenticated: false,
  bookings: load(),
  customers: mockCustomers,

  login: (email, password) => {
    if (email === "anshumesh@gmail.com" && password === "ayush5521") {
      set({ isAuthenticated: true });
      return true;
    }
    return false;
  },

  logout: () => set({ isAuthenticated: false }),

  fetchBookings: () => { set({ bookings: load() }); return () => {}; },

  updateBookingStatus: async (id, status) => {
    const updated = get().bookings.map((b) => b.id === id ? { ...b, status } : b);
    save(updated); set({ bookings: updated });
  },

  updateBookingCost: async (id, cost) => {
    const updated = get().bookings.map((b) => b.id === id ? { ...b, actualCost: cost } : b);
    save(updated); set({ bookings: updated });
  },

  addBooking: async (booking) => {
    const id = `REP-${Date.now()}`;
    const updated = [{ ...booking, id }, ...get().bookings];
    save(updated); set({ bookings: updated });
  },
}));
