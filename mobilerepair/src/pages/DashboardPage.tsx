import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAdminStore, type Booking } from "@/store/adminStore";
import { useLangStore } from "@/store/langStore";
import {
  LayoutDashboard, Smartphone, MessageSquare, Search, Plus,
  Clock, CheckCircle, AlertCircle, ArrowRight, Package, XCircle,
  User, Calendar, IndianRupee, Wrench, MapPin, Phone, Mail, RefreshCw,
} from "lucide-react";

type Tab = "overview" | "track" | "bookings" | "support";

const DashboardPage = () => {
  const { bookings } = useAdminStore();
  const { t } = useLangStore();
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [trackId, setTrackId] = useState("");
  const [trackedBooking, setTrackedBooking] = useState<Booking | null>(null);
  const [trackError, setTrackError] = useState("");

  const statusConfig: Record<Booking["status"], { label: string; icon: React.ElementType; color: string; step: number }> = {
    pending:     { label: t("adminPending"),    icon: Clock,       color: "bg-warning/10 text-warning border-warning/20",             step: 1 },
    confirmed:   { label: t("confirmed"),       icon: CheckCircle, color: "bg-primary/10 text-primary border-primary/20",             step: 2 },
    in_progress: { label: t("adminInProgress"), icon: Wrench,      color: "bg-blue-500/10 text-blue-500 border-blue-500/20",          step: 3 },
    ready:       { label: t("adminCompleted"),  icon: Package,     color: "bg-success/10 text-success border-success/20",             step: 4 },
    completed:   { label: t("completed"),       icon: CheckCircle, color: "bg-success/10 text-success border-success/20",             step: 5 },
    cancelled:   { label: t("rejected"),        icon: XCircle,     color: "bg-destructive/10 text-destructive border-destructive/20", step: 0 },
  };

  const repairSteps = [
    { step: 1, label: t("adminPending"),    icon: Clock },
    { step: 2, label: t("confirmed"),       icon: CheckCircle },
    { step: 3, label: t("adminInProgress"), icon: Wrench },
    { step: 4, label: t("adminCompleted"),  icon: Package },
    { step: 5, label: t("completed"),       icon: CheckCircle },
  ];

  const handleTrack = () => {
    const found = bookings.find((b) => b.id.toLowerCase() === trackId.trim().toLowerCase());
    if (found) { setTrackedBooking(found); setTrackError(""); }
    else { setTrackedBooking(null); setTrackError(t("noBookingFound")); }
  };

  const activeBookings = bookings.filter((b) => b.status !== "completed" && b.status !== "cancelled");
  const completedBookings = bookings.filter((b) => b.status === "completed");

  const navItems: { id: Tab; icon: React.ElementType; label: string }[] = [
    { id: "overview", icon: LayoutDashboard, label: t("adminDashboard") },
    { id: "track",    icon: Search,          label: t("trackRepairTitle") },
    { id: "bookings", icon: Smartphone,      label: t("allBookings") },
    { id: "support",  icon: MessageSquare,   label: t("support") },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* Sidebar */}
            <motion.aside initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:w-64 shrink-0">
              <div className="bg-card rounded-2xl border border-border p-4 sticky top-24">
                <div className="flex items-center gap-3 px-3 py-3 mb-3 border-b border-border">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm">U</div>
                  <div>
                    <p className="font-semibold text-sm">{t("welcomeBack")}</p>
                    <p className="text-xs text-muted-foreground">{t("overviewDesc")}</p>
                  </div>
                </div>
                <nav className="space-y-1">
                  {navItems.map((item) => (
                    <button key={item.id} onClick={() => setActiveTab(item.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-colors ${activeTab === item.id ? "bg-primary/10 text-primary font-medium" : "text-muted-foreground hover:bg-muted"}`}>
                      <item.icon className="w-5 h-5" /> {item.label}
                    </button>
                  ))}
                </nav>
                <div className="mt-4 pt-4 border-t border-border">
                  <Link to="/book">
                    <Button className="w-full gradient-primary shadow-glow" size="sm">
                      <Plus className="w-4 h-4 mr-2" /> {t("newBooking")}
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.aside>

            {/* Main Content */}
            <div className="flex-1">
              <AnimatePresence mode="wait">

                {/* OVERVIEW */}
                {activeTab === "overview" && (
                  <motion.div key="overview" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="space-y-6">
                    <div>
                      <h1 className="text-2xl md:text-3xl font-bold">{t("welcomeBack")}</h1>
                      <p className="text-muted-foreground">{t("overviewDesc")}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {[
                        { label: t("activeRepairs"),  value: activeBookings.length,    icon: Wrench,      color: "text-primary", bg: "bg-primary/10" },
                        { label: t("completed"),       value: completedBookings.length, icon: CheckCircle, color: "text-success", bg: "bg-success/10" },
                        { label: t("totalBookings"),   value: bookings.length,          icon: Smartphone,  color: "text-accent",  bg: "bg-accent/10" },
                      ].map((s) => (
                        <div key={s.label} className="bg-card rounded-xl border border-border p-6 flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center`}>
                            <s.icon className={`w-6 h-6 ${s.color}`} />
                          </div>
                          <div>
                            <p className="text-2xl font-bold">{s.value}</p>
                            <p className="text-sm text-muted-foreground">{s.label}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-2xl border border-primary/20 p-6">
                      <h2 className="font-semibold mb-1 flex items-center gap-2">
                        <Search className="w-4 h-4 text-primary" /> {t("quickTrack")}
                      </h2>
                      <p className="text-sm text-muted-foreground mb-4">{t("quickTrackDesc")}</p>
                      <div className="flex gap-3">
                        <Input placeholder={t("trackPlaceholder")} value={trackId}
                          onChange={(e) => setTrackId(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && handleTrack()} className="flex-1" />
                        <Button onClick={() => { handleTrack(); setActiveTab("track"); }} className="gradient-primary">
                          {t("track")}
                        </Button>
                      </div>
                    </div>

                    {activeBookings.length > 0 && (
                      <div className="bg-card rounded-2xl border border-border overflow-hidden">
                        <div className="p-5 border-b border-border flex items-center justify-between">
                          <h2 className="font-semibold">{t("activeRepairs")}</h2>
                          <Badge className="bg-primary/10 text-primary border-primary/20">{activeBookings.length} {t("active")}</Badge>
                        </div>
                        <div className="divide-y divide-border">
                          {activeBookings.slice(0, 3).map((b) => {
                            const sc = statusConfig[b.status];
                            const StatusIcon = sc.icon;
                            return (
                              <div key={b.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="flex items-center gap-4">
                                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center">
                                    <Smartphone className="w-5 h-5 text-primary" />
                                  </div>
                                  <div>
                                    <p className="font-semibold text-sm">{b.device}</p>
                                    <p className="text-xs text-muted-foreground">{b.issue}</p>
                                    <p className="text-xs font-mono text-muted-foreground">{b.id}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-3">
                                  <Badge className={`${sc.color} text-xs`}><StatusIcon className="w-3 h-3 mr-1" />{sc.label}</Badge>
                                  <Button variant="ghost" size="sm" onClick={() => { setTrackId(b.id); setTrackedBooking(b); setActiveTab("track"); }}>
                                    {t("track")} <ArrowRight className="w-3 h-3 ml-1" />
                                  </Button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* TRACK REPAIR */}
                {activeTab === "track" && (
                  <motion.div key="track" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="space-y-6">
                    <div>
                      <h1 className="text-2xl font-bold">{t("trackRepairTitle")}</h1>
                      <p className="text-muted-foreground">{t("trackRepairDesc")}</p>
                    </div>
                    <div className="bg-card rounded-2xl border border-border p-6">
                      <div className="flex gap-3">
                        <div className="relative flex-1">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input placeholder={t("searchPlaceholder")} value={trackId}
                            onChange={(e) => { setTrackId(e.target.value); setTrackError(""); }}
                            onKeyDown={(e) => e.key === "Enter" && handleTrack()} className="pl-10" />
                        </div>
                        <Button onClick={handleTrack} className="gradient-primary shadow-glow">
                          <Search className="w-4 h-4 mr-2" /> {t("search")}
                        </Button>
                      </div>
                      {trackError && (
                        <p className="text-sm text-destructive mt-3 flex items-center gap-2">
                          <XCircle className="w-4 h-4" /> {trackError}
                        </p>
                      )}
                    </div>

                    {trackedBooking && (
                      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                        {(() => {
                          const sc = statusConfig[trackedBooking.status];
                          const StatusIcon = sc.icon;
                          return (
                            <div className={`rounded-2xl border p-5 flex items-center gap-4 ${sc.color}`}>
                              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                                <StatusIcon className="w-6 h-6" />
                              </div>
                              <div>
                                <p className="font-bold text-lg">{sc.label}</p>
                                <p className="text-sm opacity-80">{t("bookingId")}: {trackedBooking.id}</p>
                              </div>
                              <Button variant="ghost" size="sm" className="ml-auto"
                                onClick={() => { const b = bookings.find(x => x.id === trackedBooking.id); if (b) setTrackedBooking(b); }}>
                                <RefreshCw className="w-4 h-4" />
                              </Button>
                            </div>
                          );
                        })()}

                        {trackedBooking.status !== "cancelled" && (
                          <div className="bg-card rounded-2xl border border-border p-6">
                            <h3 className="font-semibold mb-6">{t("repairProgress")}</h3>
                            <div className="relative">
                              <div className="absolute top-5 left-5 right-5 h-0.5 bg-border" />
                              <div className="absolute top-5 left-5 h-0.5 bg-primary transition-all duration-700"
                                style={{ width: `${Math.max(0, ((statusConfig[trackedBooking.status].step - 1) / 4) * 100)}%` }} />
                              <div className="relative flex justify-between">
                                {repairSteps.map((rs) => {
                                  const currentStep = statusConfig[trackedBooking.status].step;
                                  const done = currentStep >= rs.step;
                                  const active = currentStep === rs.step;
                                  return (
                                    <div key={rs.step} className="flex flex-col items-center gap-2 w-16">
                                      <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 z-10 transition-all ${done ? "bg-primary border-primary text-white" : "bg-card border-border text-muted-foreground"} ${active ? "ring-4 ring-primary/20" : ""}`}>
                                        <rs.icon className="w-4 h-4" />
                                      </div>
                                      <p className={`text-[10px] text-center leading-tight ${done ? "text-primary font-medium" : "text-muted-foreground"}`}>{rs.label}</p>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="bg-card rounded-2xl border border-border p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center"><User className="w-4 h-4 text-primary" /></div>
                            <div>
                              <p className="text-xs text-muted-foreground">{t("customer")}</p>
                              <p className="font-semibold text-sm">{trackedBooking.customerName}</p>
                              <p className="text-xs text-muted-foreground">{trackedBooking.customerPhone}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-lg bg-blue-500/10 flex items-center justify-center"><Smartphone className="w-4 h-4 text-blue-500" /></div>
                            <div>
                              <p className="text-xs text-muted-foreground">{t("device")}</p>
                              <p className="font-semibold text-sm">{trackedBooking.device}</p>
                              <p className="text-xs text-muted-foreground">{trackedBooking.issue}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-lg bg-green-500/10 flex items-center justify-center"><Calendar className="w-4 h-4 text-green-500" /></div>
                            <div>
                              <p className="text-xs text-muted-foreground">{t("scheduledDate")}</p>
                              <p className="font-semibold text-sm">{trackedBooking.scheduledDate}</p>
                              <p className="text-xs text-muted-foreground">{t("bookedOn")} {trackedBooking.createdAt}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center"><IndianRupee className="w-4 h-4 text-accent" /></div>
                            <div>
                              <p className="text-xs text-muted-foreground">{t("cost")}</p>
                              <p className="font-semibold text-sm">{trackedBooking.actualCost > 0 ? `₹${trackedBooking.actualCost}` : `₹${trackedBooking.estimatedCost} (est.)`}</p>
                              <p className="text-xs text-muted-foreground">{t("paymentAtPickup")}</p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-muted/50 rounded-xl p-4">
                          <p className="text-xs text-muted-foreground mb-1">{t("issueDesc")}</p>
                          <p className="text-sm">{trackedBooking.description}</p>
                        </div>
                      </motion.div>
                    )}

                    {!trackedBooking && !trackError && (
                      <div className="text-center py-16 text-muted-foreground">
                        <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
                        <p className="font-medium">{t("enterIdAbove")}</p>
                        <p className="text-sm mt-1">{t("enterIdDesc")}</p>
                      </div>
                    )}
                  </motion.div>
                )}

                {/* ALL BOOKINGS */}
                {activeTab === "bookings" && (
                  <motion.div key="bookings" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="space-y-6">
                    <div>
                      <h1 className="text-2xl font-bold">{t("allBookings")}</h1>
                      <p className="text-muted-foreground">{t("allBookingsDesc")}</p>
                    </div>
                    <div className="space-y-3">
                      {bookings.map((b) => {
                        const sc = statusConfig[b.status];
                        const StatusIcon = sc.icon;
                        return (
                          <div key={b.id} className="bg-card rounded-xl border border-border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-4">
                              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                <Smartphone className="w-5 h-5 text-primary" />
                              </div>
                              <div>
                                <p className="font-semibold text-sm">{b.device}</p>
                                <p className="text-xs text-muted-foreground">{b.issue} · {b.scheduledDate}</p>
                                <p className="text-xs font-mono text-muted-foreground">{b.id}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-3 flex-wrap">
                              <Badge className={`${sc.color} text-xs`}><StatusIcon className="w-3 h-3 mr-1" />{sc.label}</Badge>
                              <span className="text-sm font-semibold">₹{b.actualCost > 0 ? b.actualCost : b.estimatedCost}</span>
                              <Button variant="outline" size="sm" onClick={() => { setTrackId(b.id); setTrackedBooking(b); setActiveTab("track"); }}>
                                {t("track")} <ArrowRight className="w-3 h-3 ml-1" />
                              </Button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {/* SUPPORT */}
                {activeTab === "support" && (
                  <motion.div key="support" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} className="space-y-6">
                    <div>
                      <h1 className="text-2xl font-bold">{t("support")}</h1>
                      <p className="text-muted-foreground">{t("supportDesc")}</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {[
                        { icon: Phone,         label: t("callUs"),      value: "+91 98765 43210",      color: "text-green-500", bg: "bg-green-500/10", action: "tel:+919876543210" },
                        { icon: MessageSquare, label: "WhatsApp",        value: "Chat on WhatsApp",     color: "text-green-600", bg: "bg-green-600/10", action: "https://wa.me/919876543210" },
                        { icon: Mail,          label: "Email",           value: "support@repairhub.in", color: "text-blue-500",  bg: "bg-blue-500/10",  action: "mailto:support@repairhub.in" },
                        { icon: MapPin,        label: t("about"),        value: "MG Road, Bengaluru",   color: "text-rose-500",  bg: "bg-rose-500/10",  action: "#" },
                      ].map((item) => (
                        <a key={item.label} href={item.action} className="bg-card rounded-xl border border-border p-5 flex items-center gap-4 hover:border-primary/40 transition-colors">
                          <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center`}>
                            <item.icon className={`w-5 h-5 ${item.color}`} />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{item.label}</p>
                            <p className="text-xs text-muted-foreground">{item.value}</p>
                          </div>
                        </a>
                      ))}
                    </div>

                    <div className="bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-2xl border border-primary/20 p-6">
                      <h3 className="font-semibold mb-2">{t("referFriend")}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{t("referDesc")}</p>
                      <Button variant="outline" size="sm">{t("shareReferral")}</Button>
                    </div>

                    <div className="bg-card rounded-2xl border border-border p-6">
                      <h3 className="font-semibold mb-4">{t("faqs")}</h3>
                      <div className="space-y-3">
                        {[
                          { q: t("faq1q"), a: t("faq1a") },
                          { q: t("faq2q"), a: t("faq2a") },
                          { q: t("faq3q"), a: t("faq3a") },
                          { q: t("faq4q"), a: t("faq4a") },
                        ].map((faq) => (
                          <div key={faq.q} className="p-4 rounded-xl bg-muted/50">
                            <p className="text-sm font-medium mb-1">{faq.q}</p>
                            <p className="text-xs text-muted-foreground">{faq.a}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
