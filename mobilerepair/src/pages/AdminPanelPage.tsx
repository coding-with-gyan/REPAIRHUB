import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAdminStore, type Booking } from "@/store/adminStore";
import { useSellStore, type SellListing } from "@/store/sellStore";
import { useLangStore } from "@/store/langStore";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  LayoutDashboard, ClipboardList, Users, TrendingUp, LogOut,
  Search, IndianRupee, Smartphone, Clock, CheckCircle, XCircle,
  AlertCircle, Package, Eye, Wrench, Bell, Menu, X, ShoppingBag,
} from "lucide-react";

type Tab = "dashboard" | "bookings" | "customers" | "revenue" | "sell";

const statusOptions: { value: Booking["status"]; label: string }[] = [
  { value: "pending",     label: "Pending" },
  { value: "confirmed",   label: "Confirmed" },
  { value: "in_progress", label: "In Progress" },
  { value: "ready",       label: "Ready for Pickup" },
  { value: "completed",   label: "Completed" },
  { value: "cancelled",   label: "Cancelled" },
];

const statusBadge: Record<string, { className: string; icon: React.ElementType }> = {
  pending:     { className: "bg-yellow-100 text-yellow-700 border-yellow-200",  icon: Clock },
  confirmed:   { className: "bg-blue-100 text-blue-700 border-blue-200",        icon: CheckCircle },
  in_progress: { className: "bg-purple-100 text-purple-700 border-purple-200",  icon: Wrench },
  ready:       { className: "bg-green-100 text-green-700 border-green-200",     icon: Package },
  completed:   { className: "bg-green-100 text-green-700 border-green-200",     icon: CheckCircle },
  cancelled:   { className: "bg-red-100 text-red-700 border-red-200",           icon: XCircle },
};

const AdminPanelPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, bookings, customers, logout, updateBookingStatus, updateBookingCost, fetchBookings } = useAdminStore();
  const { listings, updateStatus, makeOffer, fetchListings } = useSellStore();
  const { t } = useLangStore();
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [editCost, setEditCost] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState<SellListing | null>(null);
  const [offerAmount, setOfferAmount] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const unsub1 = fetchListings();
    const unsub2 = fetchBookings();
    return () => { unsub1?.(); unsub2?.(); };
  }, []);

  if (!isAuthenticated) {
    navigate("/admin/login");
    return null;
  }

  const totalRevenue = bookings.filter(b => b.status === "completed").reduce((s, b) => s + (b.actualCost || b.estimatedCost), 0);
  const pendingCount = bookings.filter(b => b.status === "pending").length;
  const inProgressCount = bookings.filter(b => b.status === "in_progress" || b.status === "ready").length;
  const completedCount = bookings.filter(b => b.status === "completed").length;
  const newRequests = bookings.filter(b => b.status === "pending");

  const filteredBookings = bookings.filter(b => {
    const q = search.toLowerCase();
    const matchSearch = b.id.toLowerCase().includes(q) || b.customerName.toLowerCase().includes(q) || b.device.toLowerCase().includes(q);
    const matchStatus = statusFilter === "all" || b.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleLogout = () => { logout(); navigate("/admin/login"); };

  const navItems = [
    { id: "dashboard" as Tab, icon: LayoutDashboard, label: "Dashboard" },
    { id: "bookings"  as Tab, icon: ClipboardList,   label: "Bookings" },
    { id: "sell"      as Tab, icon: ShoppingBag,      label: "Sell Requests" },
    { id: "customers" as Tab, icon: Users,            label: "Customers" },
    { id: "revenue"   as Tab, icon: TrendingUp,       label: "Revenue" },
  ];

  const SidebarContent = () => (
    <>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <Wrench className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg">repair<span className="text-primary">hub</span></span>
        </div>
        <p className="text-xs text-muted-foreground ml-10">Admin Panel</p>
      </div>

      <nav className="space-y-1 flex-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => { setActiveTab(item.id); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
              activeTab === item.id
                ? "bg-primary text-white font-medium shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            {item.label}
            {item.id === "bookings" && pendingCount > 0 && (
              <span className="ml-auto bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {pendingCount}
              </span>
            )}
            {item.id === "sell" && listings.filter(l => l.status === "pending").length > 0 && (
              <span className="ml-auto bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {listings.filter(l => l.status === "pending").length}
              </span>
            )}
          </button>
        ))}
      </nav>

      <Button variant="ghost" onClick={handleLogout} className="justify-start text-muted-foreground w-full mt-4">
        <LogOut className="w-5 h-5 mr-2" /> Sign Out
      </Button>
    </>
  );

  return (
    <div className="min-h-screen bg-muted/30 flex">

      {/* Desktop Sidebar */}
      <aside className="w-64 bg-card border-r border-border p-6 hidden lg:flex flex-col fixed h-full">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-64 bg-card p-6 flex flex-col shadow-xl">
            <SidebarContent />
          </div>
          <div className="flex-1 bg-black/40" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main */}
      <main className="flex-1 lg:ml-64 p-4 md:p-8 overflow-auto">

        {/* Top bar */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 rounded-lg hover:bg-muted" onClick={() => setSidebarOpen(true)}>
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold capitalize">{activeTab}</h1>
              <p className="text-sm text-muted-foreground">
                {activeTab === "dashboard" && "Overview of all activity"}
                {activeTab === "bookings"  && `${bookings.length} total bookings`}
                {activeTab === "sell"      && `${listings.length} sell requests`}
                {activeTab === "customers" && `${customers.length} registered customers`}
                {activeTab === "revenue"   && "Financial overview"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {pendingCount > 0 && (
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 rounded-xl hover:bg-muted transition-colors relative"
                >
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">{pendingCount}</span>
                </button>
                {showNotifications && (
                  <div className="absolute right-0 top-10 w-80 bg-card border border-border rounded-2xl shadow-2xl z-50 overflow-hidden">
                    <div className="p-4 border-b border-border flex items-center justify-between">
                      <p className="font-semibold text-sm">🔔 Notifications</p>
                      <button onClick={() => setShowNotifications(false)} className="text-muted-foreground hover:text-foreground">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-border">
                      {newRequests.map(b => (
                        <button key={b.id} onClick={() => { setActiveTab("bookings"); setShowNotifications(false); }}
                          className="w-full p-3 text-left hover:bg-muted transition-colors flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                            <Smartphone className="w-4 h-4 text-red-500" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold">{b.customerName}</p>
                            <p className="text-xs text-muted-foreground">{b.device} · {b.issue}</p>
                            <p className="text-xs text-red-500 font-medium mt-0.5">New repair request</p>
                          </div>
                        </button>
                      ))}
                      {listings.filter(l => l.status === "pending").map(l => (
                        <button key={l.id} onClick={() => { setActiveTab("sell"); setShowNotifications(false); }}
                          className="w-full p-3 text-left hover:bg-muted transition-colors flex items-start gap-3">
                          <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center shrink-0 mt-0.5">
                            <ShoppingBag className="w-4 h-4 text-orange-500" />
                          </div>
                          <div>
                            <p className="text-xs font-semibold">{l.sellerName}</p>
                            <p className="text-xs text-muted-foreground">{l.brand} {l.model} · ₹{l.askingPrice.toLocaleString()}</p>
                            <p className="text-xs text-orange-500 font-medium mt-0.5">New sell request</p>
                          </div>
                        </button>
                      ))}
                    </div>
                    <div className="p-3 border-t border-border">
                      <button onClick={() => { setActiveTab("bookings"); setShowNotifications(false); }}
                        className="w-full text-xs text-primary font-semibold hover:underline">View all bookings →</button>
                    </div>
                  </div>
                )}
              </div>
            )}
            <Button variant="ghost" size="sm" onClick={handleLogout} className="hidden sm:flex text-muted-foreground">
              <LogOut className="w-4 h-4 mr-1" /> Logout
            </Button>
          </div>
        </div>

        <AnimatePresence mode="wait">

          {/* ── DASHBOARD ── */}
          {activeTab === "dashboard" && (
            <motion.div key="dashboard" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">

              {/* Metric cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "Total Revenue",  value: `₹${totalRevenue}`,  icon: IndianRupee,  bg: "bg-green-500/10",  color: "text-green-600" },
                  { label: "Pending",        value: pendingCount,         icon: Clock,        bg: "bg-yellow-500/10", color: "text-yellow-600" },
                  { label: "In Progress",    value: inProgressCount,      icon: Wrench,       bg: "bg-blue-500/10",   color: "text-blue-600" },
                  { label: "Completed",      value: completedCount,       icon: CheckCircle,  bg: "bg-green-500/10",  color: "text-green-600" },
                ].map(s => (
                  <div key={s.label} className="bg-card rounded-xl border border-border p-5 flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center shrink-0`}>
                      <s.icon className={`w-6 h-6 ${s.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold">{s.value}</p>
                      <p className="text-xs text-muted-foreground">{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* New Requests */}
              {newRequests.length > 0 && (
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  <div className="p-5 border-b border-border flex items-center justify-between">
                    <h2 className="font-semibold flex items-center gap-2">
                      <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                      New Requests
                    </h2>
                    <Badge className="bg-red-100 text-red-700 border-red-200">{newRequests.length} new</Badge>
                  </div>
                  <div className="divide-y divide-border">
                    {newRequests.map(b => (
                      <div key={b.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                            <Smartphone className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm">{b.customerName}</p>
                            <p className="text-xs text-muted-foreground">{b.device} · {b.issue}</p>
                            <p className="text-xs font-mono text-muted-foreground">{b.id}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold">₹{b.estimatedCost}</span>
                          <Select value={b.status} onValueChange={val => updateBookingStatus(b.id, val as Booking["status"])}>
                            <SelectTrigger className="w-36 h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {statusOptions.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                            </SelectContent>
                          </Select>
                          <Button variant="ghost" size="sm" onClick={() => { setSelectedBooking(b); setEditCost(String(b.estimatedCost)); }}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recent all bookings */}
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="p-5 border-b border-border flex items-center justify-between">
                  <h2 className="font-semibold">Recent Bookings</h2>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab("bookings")}>View All</Button>
                </div>
                <div className="divide-y divide-border">
                  {bookings.slice(0, 5).map(b => {
                    const sb = statusBadge[b.status];
                    const SIcon = sb.icon;
                    return (
                      <div key={b.id} className="p-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                            <Smartphone className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-medium">{b.customerName}</p>
                            <p className="text-xs text-muted-foreground">{b.device} · {b.scheduledDate}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge className={`${sb.className} text-xs`}><SIcon className="w-3 h-3 mr-1" />{statusOptions.find(o => o.value === b.status)?.label}</Badge>
                          <span className="text-sm font-semibold">₹{b.actualCost || b.estimatedCost}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── BOOKINGS ── */}
          {activeTab === "bookings" && (
            <motion.div key="bookings" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search by ID, name, device..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    {statusOptions.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Booking ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Device</TableHead>
                      <TableHead>Issue</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Cost</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredBookings.map(b => {
                      const sb = statusBadge[b.status];
                      const SIcon = sb.icon;
                      return (
                        <TableRow key={b.id}>
                          <TableCell className="font-mono text-xs">{b.id}</TableCell>
                          <TableCell>
                            <p className="font-medium text-sm">{b.customerName}</p>
                            <p className="text-xs text-muted-foreground">{b.customerEmail}</p>
                          </TableCell>
                          <TableCell className="text-sm">{b.device}</TableCell>
                          <TableCell className="text-sm">{b.issue}</TableCell>
                          <TableCell>
                            <Select value={b.status} onValueChange={val => updateBookingStatus(b.id, val as Booking["status"])}>
                              <SelectTrigger className="w-40 h-8 text-xs">
                                <Badge className={`${sb.className} text-xs`}><SIcon className="w-3 h-3 mr-1" />{statusOptions.find(o => o.value === b.status)?.label}</Badge>
                              </SelectTrigger>
                              <SelectContent>
                                {statusOptions.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                              </SelectContent>
                            </Select>
                          </TableCell>
                          <TableCell className="text-sm">
                            <p>Est: ₹{b.estimatedCost}</p>
                            {b.actualCost > 0 && <p className="font-semibold text-green-600">Act: ₹{b.actualCost}</p>}
                          </TableCell>
                          <TableCell>
                            <Button variant="ghost" size="sm" onClick={() => { setSelectedBooking(b); setEditCost(b.actualCost ? String(b.actualCost) : String(b.estimatedCost)); }}>
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </motion.div>
          )}

          {/* ── SELL REQUESTS ── */}
          {activeTab === "sell" && (
            <motion.div key="sell" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Listing ID</TableHead>
                      <TableHead>Seller</TableHead>
                      <TableHead>Device</TableHead>
                      <TableHead>Condition</TableHead>
                      <TableHead>Asking Price</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {listings.map((l) => (
                      <TableRow key={l.id}>
                        <TableCell className="font-mono text-xs">{l.id}</TableCell>
                        <TableCell>
                          <p className="font-medium text-sm">{l.sellerName}</p>
                          <p className="text-xs text-muted-foreground">{l.sellerEmail}</p>
                        </TableCell>
                        <TableCell className="text-sm">{l.brand} {l.model} ({l.storage})</TableCell>
                        <TableCell className="text-sm capitalize">{l.condition}</TableCell>
                        <TableCell className="text-sm font-semibold">₹{l.askingPrice.toLocaleString()}</TableCell>
                        <TableCell>
                          <Select value={l.status} onValueChange={(v) => updateStatus(l.id, v as SellListing["status"])}>
                            <SelectTrigger className="w-36 h-8 text-xs"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {(["pending","reviewed","offer_made","accepted","rejected"] as const).map((s) => (
                                <SelectItem key={s} value={s} className="capitalize">{s.replace("_", " ")}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" onClick={() => { setSelectedListing(l); setOfferAmount(l.adminOffer ? String(l.adminOffer) : ""); }}>
                            <Eye className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </motion.div>
          )}

          {/* ── CUSTOMERS ── */}
          {activeTab === "customers" && (
            <motion.div key="customers" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Total Bookings</TableHead>
                      <TableHead>Total Spent</TableHead>
                      <TableHead>Last Visit</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {customers.map(c => (
                      <TableRow key={c.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                              {c.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-sm">{c.name}</p>
                              <p className="text-xs text-muted-foreground">{c.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{c.phone}</TableCell>
                        <TableCell className="text-sm">{c.totalBookings}</TableCell>
                        <TableCell className="text-sm font-semibold text-green-600">₹{c.totalSpent}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{c.lastVisit}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </motion.div>
          )}

          {/* ── REVENUE ── */}
          {activeTab === "revenue" && (
            <motion.div key="revenue" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-card rounded-xl border border-border p-6">
                  <p className="text-sm text-muted-foreground mb-1">Total Revenue</p>
                  <p className="text-3xl font-bold text-green-600">₹{totalRevenue}</p>
                  <p className="text-xs text-muted-foreground mt-1">From {completedCount} completed repairs</p>
                </div>
                <div className="bg-card rounded-xl border border-border p-6">
                  <p className="text-sm text-muted-foreground mb-1">Avg. Repair Cost</p>
                  <p className="text-3xl font-bold">₹{completedCount > 0 ? Math.round(totalRevenue / completedCount) : 0}</p>
                  <p className="text-xs text-muted-foreground mt-1">Per completed booking</p>
                </div>
                <div className="bg-card rounded-xl border border-border p-6">
                  <p className="text-sm text-muted-foreground mb-1">Pending Revenue</p>
                  <p className="text-3xl font-bold text-yellow-600">
                    ₹{bookings.filter(b => b.status !== "completed" && b.status !== "cancelled").reduce((s, b) => s + b.estimatedCost, 0)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">From active bookings</p>
                </div>
              </div>

              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-semibold mb-4">Revenue by Brand</h3>
                <div className="space-y-3">
                  {Object.entries(
                    bookings.filter(b => b.status === "completed").reduce<Record<string, number>>((acc, b) => {
                      acc[b.brand] = (acc[b.brand] || 0) + (b.actualCost || b.estimatedCost);
                      return acc;
                    }, {})
                  ).map(([brand, amount]) => (
                    <div key={brand} className="flex items-center gap-3">
                      <span className="text-sm font-medium w-20">{brand}</span>
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div className="bg-primary rounded-full h-2 transition-all" style={{ width: `${totalRevenue ? (amount / totalRevenue) * 100 : 0}%` }} />
                      </div>
                      <span className="text-sm font-semibold w-20 text-right">₹{amount}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-xl border border-border p-6">
                <h3 className="font-semibold mb-4">Revenue by Issue Type</h3>
                <div className="space-y-3">
                  {Object.entries(
                    bookings.filter(b => b.status === "completed").reduce<Record<string, { count: number; revenue: number }>>((acc, b) => {
                      if (!acc[b.issue]) acc[b.issue] = { count: 0, revenue: 0 };
                      acc[b.issue].count++;
                      acc[b.issue].revenue += b.actualCost || b.estimatedCost;
                      return acc;
                    }, {})
                  ).map(([issue, data]) => (
                    <div key={issue} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="text-sm font-medium">{issue}</p>
                        <p className="text-xs text-muted-foreground">{data.count} repairs</p>
                      </div>
                      <span className="font-semibold text-green-600">₹{data.revenue}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Booking Detail Dialog */}
      <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Booking — {selectedBooking?.id}</DialogTitle>
          </DialogHeader>
          {selectedBooking && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  { label: "Customer",  value: selectedBooking.customerName },
                  { label: "Email",     value: selectedBooking.customerEmail },
                  { label: "Phone",     value: selectedBooking.customerPhone },
                  { label: "Device",    value: selectedBooking.device },
                  { label: "Issue",     value: selectedBooking.issue },
                  { label: "Scheduled", value: selectedBooking.scheduledDate },
                ].map(f => (
                  <div key={f.label}>
                    <p className="text-muted-foreground text-xs">{f.label}</p>
                    <p className="font-medium">{f.value}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Description</p>
                <p className="text-sm bg-muted/50 rounded-lg p-3">{selectedBooking.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select
                    value={selectedBooking.status}
                    onValueChange={val => {
                      updateBookingStatus(selectedBooking.id, val as Booking["status"]);
                      setSelectedBooking({ ...selectedBooking, status: val as Booking["status"] });
                    }}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {statusOptions.map(o => <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Actual Cost (₹)</Label>
                  <Input type="number" value={editCost} onChange={e => setEditCost(e.target.value)} />
                </div>
              </div>
              <Button
                onClick={() => {
                  if (editCost) updateBookingCost(selectedBooking.id, parseFloat(editCost));
                  setSelectedBooking(null);
                }}
                className="w-full gradient-primary"
              >
                Save Changes
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
      {/* Sell Listing Detail Dialog */}
      <Dialog open={!!selectedListing} onOpenChange={() => setSelectedListing(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Sell Request — {selectedListing?.id}</DialogTitle>
          </DialogHeader>
          {selectedListing && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[
                  { label: "Seller",    value: selectedListing.sellerName },
                  { label: "Email",     value: selectedListing.sellerEmail },
                  { label: "Phone",     value: selectedListing.sellerPhone },
                  { label: "Device",    value: `${selectedListing.brand} ${selectedListing.model}` },
                  { label: "Storage",   value: selectedListing.storage },
                  { label: "Condition", value: selectedListing.condition },
                  { label: "Asking",    value: `₹${selectedListing.askingPrice.toLocaleString()}` },
                  { label: "Submitted", value: selectedListing.createdAt },
                ].map((f) => (
                  <div key={f.label}>
                    <p className="text-muted-foreground text-xs">{f.label}</p>
                    <p className="font-medium capitalize">{f.value}</p>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Description</p>
                <p className="text-sm bg-muted/50 rounded-lg p-3">{selectedListing.description}</p>
              </div>
              {selectedListing.images && selectedListing.images.length > 0 && (
                <div>
                  <p className="text-xs text-muted-foreground mb-2">📸 Phone Photos</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedListing.images.map((img, i) => (
                      <img key={i} src={img} className="w-20 h-20 rounded-xl object-cover border border-border shadow-sm" />
                    ))}
                  </div>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select
                    value={selectedListing.status}
                    onValueChange={(v) => {
                      updateStatus(selectedListing.id, v as SellListing["status"]);
                      setSelectedListing({ ...selectedListing, status: v as SellListing["status"] });
                    }}
                  >
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {(["pending","reviewed","offer_made","accepted","rejected"] as const).map((s) => (
                        <SelectItem key={s} value={s} className="capitalize">{s.replace("_", " ")}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Our Offer (₹)</Label>
                  <Input type="number" placeholder="Enter offer" value={offerAmount} onChange={(e) => setOfferAmount(e.target.value)} />
                </div>
              </div>
              <Button
                onClick={() => {
                  if (offerAmount) makeOffer(selectedListing.id, parseFloat(offerAmount));
                  setSelectedListing(null);
                }}
                className="w-full gradient-primary"
              >
                Save & Send Offer
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminPanelPage;
