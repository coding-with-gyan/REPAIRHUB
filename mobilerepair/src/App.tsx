import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSellStore } from "@/store/sellStore";
import { useAdminStore } from "@/store/adminStore";
import Index from "./pages/Index";
import BookingPage from "./pages/BookingPage";
import DashboardPage from "./pages/DashboardPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminPanelPage from "./pages/AdminPanelPage";
import NotFound from "./pages/NotFound";
import SellPage from "./pages/SellPage";
import TrackSellPage from "./pages/TrackSellPage";
import LanguageBanner from "./components/layout/LanguageBanner";

const queryClient = new QueryClient();

const AppInner = () => {
  const fetchListings = useSellStore((s) => s.fetchListings);
  const fetchBookings = useAdminStore((s) => s.fetchBookings);
  useEffect(() => {
    const unsub1 = fetchListings();
    const unsub2 = fetchBookings();
    return () => {
      if (unsub1) unsub1();
      if (unsub2) unsub2();
    };
  }, [fetchListings, fetchBookings]);
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppInner />
        <LanguageBanner />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminPanelPage />} />
          <Route path="/sell" element={<SellPage />} />
          <Route path="/track-sell" element={<TrackSellPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
