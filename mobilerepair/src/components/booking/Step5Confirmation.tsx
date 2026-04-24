import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useBookingStore } from "@/store/bookingStore";
import { useAdminStore } from "@/store/adminStore";
import {
  ArrowLeft, Check, Smartphone, User, Calendar, AlertCircle,
  IndianRupee, Copy, PartyPopper, MessageCircle, Clock,
  CreditCard, Wallet, Building2, QrCode, Shield, Lock,
  CheckCircle2, Loader2,
} from "lucide-react";
import { format, parseISO } from "date-fns";
import { toast } from "@/hooks/use-toast";
import { useLangStore } from "@/store/langStore";

const generateBookingId = () => {
  const year = new Date().getFullYear();
  const random = Math.floor(10000 + Math.random() * 90000);
  return `REP-${year}-${random}`;
};

type PaymentMethod = "upi" | "card" | "netbanking" | "wallet";
type Screen = "summary" | "payment" | "processing" | "success";

const upiApps = [
  { id: "gpay",    label: "Google Pay",  color: "bg-blue-50 border-blue-200",   emoji: "🔵" },
  { id: "phonepe", label: "PhonePe",     color: "bg-purple-50 border-purple-200", emoji: "🟣" },
  { id: "paytm",   label: "Paytm",       color: "bg-blue-50 border-blue-200",   emoji: "💙" },
  { id: "bhim",    label: "BHIM UPI",    color: "bg-orange-50 border-orange-200", emoji: "🟠" },
];

const banks = ["State Bank of India", "HDFC Bank", "ICICI Bank", "Axis Bank", "Kotak Bank", "Punjab National Bank"];

const wallets = [
  { id: "paytm",   label: "Paytm Wallet", emoji: "💙" },
  { id: "amazon",  label: "Amazon Pay",   emoji: "🟡" },
  { id: "mobikwik",label: "MobiKwik",     emoji: "🔷" },
];

const Step5Confirmation = () => {
  const navigate = useNavigate();
  const { userInfo, deviceInfo, problemInfo, scheduleInfo, estimatedCost, setStep, resetBooking } = useBookingStore();
  const { addBooking } = useAdminStore();
  const { t } = useLangStore();

  const [screen, setScreen] = useState<Screen>("summary");
  const [bookingId] = useState(generateBookingId());
  const [payMethod, setPayMethod] = useState<PaymentMethod>("upi");
  const [selectedUpi, setSelectedUpi] = useState("");
  const [upiId, setUpiId] = useState("");
  const [selectedBank, setSelectedBank] = useState("");
  const [selectedWallet, setSelectedWallet] = useState("");
  const [card, setCard] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [payNow, setPayNow] = useState(false); // true = pay now, false = pay at pickup

  const formattedDate = scheduleInfo.date ? format(parseISO(scheduleInfo.date), "EEEE, MMMM d, yyyy") : "";

  const isPaymentValid = () => {
    if (!payNow) return true;
    if (payMethod === "upi") return selectedUpi !== "" || upiId.includes("@");
    if (payMethod === "card") return card.number.length >= 16 && card.name && card.expiry && card.cvv.length >= 3;
    if (payMethod === "netbanking") return selectedBank !== "";
    if (payMethod === "wallet") return selectedWallet !== "";
    return false;
  };

  const handlePay = () => {
    setScreen("processing");
    setTimeout(() => {
      addBooking({
        id: bookingId,
        customerName: userInfo.fullName,
        customerEmail: userInfo.email,
        customerPhone: userInfo.phone,
        device: `${deviceInfo.brand} ${deviceInfo.model}`,
        brand: deviceInfo.brand,
        issue: problemInfo.type,
        description: problemInfo.description,
        status: "pending",
        estimatedCost,
        actualCost: 0,
        scheduledDate: scheduleInfo.date,
        createdAt: new Date().toISOString().split("T")[0],
      });
      setScreen("success");
      toast({ title: "Booking Confirmed! 🎉", description: `Booking ID: ${bookingId}` });
    }, 2500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(bookingId);
    toast({ title: "Copied!", description: "Booking ID copied to clipboard" });
  };

  // ── PROCESSING ──
  if (screen === "processing") {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-sm mx-auto text-center py-20">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-primary animate-spin" />
        </div>
        <h2 className="text-xl font-bold mb-2">{t("processingPayment")}</h2>
        <p className="text-muted-foreground text-sm">{t("doNotClose")}</p>
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Lock className="w-3 h-3" /> {t("sslSecured")}
        </div>
      </motion.div>
    );
  }

  // ── SUCCESS ──
  if (screen === "success") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-lg mx-auto text-center">
        <motion.div
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="w-24 h-24 mx-auto mb-6 rounded-full gradient-primary flex items-center justify-center shadow-glow"
        >
          <PartyPopper className="w-12 h-12 text-white" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h2 className="text-3xl font-bold mb-2">
            {payNow ? t("paymentSuccess") : t("bookingConfirmed")}
          </h2>
          <p className="text-muted-foreground mb-6">{t("thankYou")}, {userInfo.fullName}!</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="bg-card rounded-2xl border border-border p-6 mb-4"
        >
          <p className="text-xs text-muted-foreground mb-1">{t("bookingId")}</p>
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-2xl font-mono font-bold text-gradient">{bookingId}</span>
            <Button variant="ghost" size="sm" onClick={handleCopy}><Copy className="w-4 h-4" /></Button>
          </div>
          {payNow && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
              <div className="text-left">
                <p className="text-sm font-semibold text-green-700">₹{estimatedCost} Paid</p>
                <p className="text-xs text-green-600">{t("paidAdvance")}</p>
              </div>
            </div>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
          className="bg-muted/50 rounded-xl p-5 text-left mb-6"
        >
          <h3 className="font-semibold mb-3">{t("whatsNext")}</h3>
          <div className="space-y-2.5">
            {[
              { icon: MessageCircle, text: t("confirmViaWhatsapp") },
              { icon: Clock,         text: t("techContact") },
              { icon: Smartphone,    text: t("repairTimeline") },
              { icon: IndianRupee,   text: payNow ? t("balancePickup") : t("paymentAtPickup") },
            ].map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <s.icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm">{s.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Button variant="outline" onClick={() => navigate("/dashboard")} className="flex-1">{t("viewDashboard")}</Button>
          <Button onClick={() => { resetBooking(); navigate("/book"); }} className="flex-1 gradient-primary">{t("bookAnother")}</Button>
        </motion.div>
      </motion.div>
    );
  }

  // ── PAYMENT SCREEN ──
  if (screen === "payment") {
    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-1">{t("payment")}</h2>
          <p className="text-muted-foreground text-sm">{t("choosePayment")}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left — amount + method tabs */}
          <div className="lg:col-span-2 space-y-4">
            {/* Amount card */}
            <div className="bg-gradient-to-br from-primary/10 to-blue-500/10 border border-primary/20 rounded-2xl p-5">
              <p className="text-xs text-muted-foreground mb-1">{t("amountToPay")}</p>
              <p className="text-4xl font-bold text-gradient">₹{estimatedCost}</p>
              <p className="text-xs text-muted-foreground mt-1">{deviceInfo.brand} {deviceInfo.model} · {problemInfo.type}</p>
            </div>

            {/* Pay now vs pickup */}
            <div className="bg-card border border-border rounded-2xl p-4 space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">{t("payAtPickup")}</p>
              {[
                { val: false, label: t("payAtPickup"), desc: t("payAtPickupDesc") },
                { val: true,  label: t("payNow"),       desc: t("payNowDesc") },
              ].map(opt => (
                <button
                  key={String(opt.val)}
                  onClick={() => setPayNow(opt.val)}
                  className={`w-full text-left p-3 rounded-xl border-2 transition-all ${
                    payNow === opt.val ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                  }`}
                >
                  <p className="text-sm font-medium">{opt.label}</p>
                  <p className="text-xs text-muted-foreground">{opt.desc}</p>
                </button>
              ))}
            </div>

            {/* Security badge */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/50 rounded-xl p-3">
              <Shield className="w-4 h-4 text-green-500 shrink-0" />
              <span>{t("securePayment")}</span>
            </div>
          </div>

          {/* Right — payment form */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {!payNow ? (
                <motion.div key="pickup" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="bg-card border border-border rounded-2xl p-6 text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                    <IndianRupee className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold mb-2">{t("payAtPickupTitle")}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{t("payAtPickupInfo")}</p>
                  <div className="bg-muted/50 rounded-xl p-3 text-xs text-muted-foreground">{t("storeAccepts")}</div>
                </motion.div>
              ) : (
                <motion.div key="paynow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="bg-card border border-border rounded-2xl overflow-hidden"
                >
                  {/* Method tabs */}
                  <div className="grid grid-cols-4 border-b border-border">
                    {([
                      { id: "upi",        icon: QrCode,     label: t("upi") },
                      { id: "card",       icon: CreditCard, label: t("card") },
                      { id: "netbanking", icon: Building2,  label: t("netBanking") },
                      { id: "wallet",     icon: Wallet,     label: t("wallet") },
                    ] as { id: PaymentMethod; icon: React.ElementType; label: string }[]).map(m => (
                      <button
                        key={m.id}
                        onClick={() => setPayMethod(m.id)}
                        className={`flex flex-col items-center gap-1 py-3 text-xs font-medium transition-all border-b-2 ${
                          payMethod === m.id
                            ? "border-primary text-primary bg-primary/5"
                            : "border-transparent text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <m.icon className="w-4 h-4" />
                        {m.label}
                      </button>
                    ))}
                  </div>

                  <div className="p-5">
                    <AnimatePresence mode="wait">

                      {/* UPI */}
                      {payMethod === "upi" && (
                        <motion.div key="upi" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                          <div className="grid grid-cols-2 gap-2">
                            {upiApps.map(app => (
                              <button
                                key={app.id}
                                onClick={() => setSelectedUpi(app.id)}
                                className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                                  selectedUpi === app.id ? "border-primary bg-primary/5" : `${app.color} hover:border-primary/40`
                                }`}
                              >
                                <span className="text-xl">{app.emoji}</span>
                                <span className="text-sm font-medium">{app.label}</span>
                                {selectedUpi === app.id && <Check className="w-4 h-4 text-primary ml-auto" />}
                              </button>
                            ))}
                          </div>
                          <div className="relative flex items-center gap-2">
                            <div className="flex-1 h-px bg-border" />
                            <span className="text-xs text-muted-foreground">{t("orEnterUpi")}</span>
                            <div className="flex-1 h-px bg-border" />
                          </div>
                          <div>
                            <Label className="text-xs mb-1 block">{t("upiId")}</Label>
                            <Input
                              placeholder="yourname@upi"
                              value={upiId}
                              onChange={e => { setUpiId(e.target.value); setSelectedUpi(""); }}
                            />
                          </div>
                        </motion.div>
                      )}

                      {/* Card */}
                      {payMethod === "card" && (
                        <motion.div key="card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                          <div>
                            <Label className="text-xs mb-1 block">{t("cardNumber")}</Label>
                            <Input
                              placeholder="1234 5678 9012 3456"
                              maxLength={19}
                              value={card.number}
                              onChange={e => {
                                const v = e.target.value.replace(/\D/g, "").slice(0, 16);
                                setCard(c => ({ ...c, number: v.replace(/(.{4})/g, "$1 ").trim() }));
                              }}
                            />
                          </div>
                          <div>
                            <Label className="text-xs mb-1 block">{t("cardName")}</Label>
                            <Input placeholder="Name on card" value={card.name} onChange={e => setCard(c => ({ ...c, name: e.target.value }))} />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div>
                              <Label className="text-xs mb-1 block">{t("expiry")}</Label>
                              <Input
                                placeholder="MM/YY"
                                maxLength={5}
                                value={card.expiry}
                                onChange={e => {
                                  let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                                  if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
                                  setCard(c => ({ ...c, expiry: v }));
                                }}
                              />
                            </div>
                            <div>
                              <Label className="text-xs mb-1 block">{t("cvv")}</Label>
                              <Input placeholder="•••" maxLength={4} type="password" value={card.cvv} onChange={e => setCard(c => ({ ...c, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) }))} />
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Lock className="w-3 h-3" /> {t("cardSecure")}
                          </div>
                        </motion.div>
                      )}

                      {/* Net Banking */}
                      {payMethod === "netbanking" && (
                        <motion.div key="nb" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                          <Label className="text-xs mb-1 block">{t("selectBank")}</Label>
                          <div className="grid grid-cols-1 gap-2">
                            {banks.map(bank => (
                              <button
                                key={bank}
                                onClick={() => setSelectedBank(bank)}
                                className={`flex items-center justify-between p-3 rounded-xl border-2 text-sm transition-all ${
                                  selectedBank === bank ? "border-primary bg-primary/5 font-medium" : "border-border hover:border-primary/40"
                                }`}
                              >
                                <span>{bank}</span>
                                {selectedBank === bank && <Check className="w-4 h-4 text-primary" />}
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {/* Wallet */}
                      {payMethod === "wallet" && (
                        <motion.div key="wallet" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
                          {wallets.map(w => (
                            <button
                              key={w.id}
                              onClick={() => setSelectedWallet(w.id)}
                              className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                                selectedWallet === w.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                              }`}
                            >
                              <span className="text-2xl">{w.emoji}</span>
                              <span className="font-medium text-sm">{w.label}</span>
                              {selectedWallet === w.id && <Check className="w-4 h-4 text-primary ml-auto" />}
                            </button>
                          ))}
                        </motion.div>
                      )}

                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom buttons */}
        <div className="flex gap-4 mt-6">
          <Button variant="outline" size="lg" onClick={() => setScreen("summary")} className="flex-1">
            <ArrowLeft className="mr-2 w-4 h-4" /> Back
          </Button>
          <Button
            size="lg"
            onClick={handlePay}
            disabled={!isPaymentValid()}
            className="flex-1 gradient-primary shadow-glow disabled:opacity-50"
          >
            {payNow ? (
              <><IndianRupee className="mr-1 w-4 h-4" /> Pay ₹{estimatedCost}</>
            ) : (
              <><Check className="mr-2 w-4 h-4" /> Confirm Booking</>
            )}
          </Button>
        </div>
      </motion.div>
    );
  }

  // ── SUMMARY SCREEN ──
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">{t("confirmBooking")}</h2>
        <p className="text-muted-foreground">{t("reviewDetails")}</p>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="bg-card rounded-2xl border border-border overflow-hidden mb-6"
      >
        <div className="gradient-primary p-6 flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
            <Smartphone className="w-7 h-7 text-white" />
          </div>
          <div className="text-white">
            <h3 className="text-xl font-bold">{deviceInfo.brand} {deviceInfo.model}</h3>
            <p className="opacity-80 text-sm">{problemInfo.type}</p>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50">
              <User className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground">{t("customer")}</p>
                <p className="font-medium">{userInfo.fullName}</p>
                <p className="text-sm text-muted-foreground">{userInfo.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50">
              <Calendar className="w-5 h-5 text-primary mt-0.5" />
              <div>
                <p className="text-xs text-muted-foreground">{t("scheduledDate")}</p>
                <p className="font-medium">{formattedDate}</p>
                <p className="text-sm text-muted-foreground">{scheduleInfo.time}</p>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-muted/50">
            <AlertCircle className="w-5 h-5 text-accent mt-0.5" />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Issue</p>
              <p className="font-medium">{problemInfo.description}</p>
              <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-accent/10 text-accent text-xs capitalize">
                {problemInfo.severity} severity
              </span>
            </div>
          </div>

          <div className="border-t border-border pt-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{t("totalEstimated")}</p>
              <p className="text-xs text-muted-foreground">{t("inclGst")}</p>
            </div>
            <span className="text-3xl font-bold text-gradient">₹{estimatedCost}</span>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="bg-muted/50 rounded-xl p-4 mb-6"
      >
        <p className="text-sm text-muted-foreground">
          By continuing, you agree to our{" "}
          <a href="#" className="text-primary hover:underline">Terms of Service</a> and{" "}
          <a href="#" className="text-primary hover:underline">Privacy Policy</a>.
          A 90-day warranty applies to all repairs.
        </p>
      </motion.div>

      <div className="flex gap-4">
        <Button variant="outline" size="lg" onClick={() => setStep(4)} className="flex-1">
          <ArrowLeft className="mr-2 w-5 h-5" /> {t("back")}
        </Button>
        <Button size="lg" onClick={() => setScreen("payment")} className="flex-1 gradient-primary shadow-glow">
          <IndianRupee className="mr-2 w-5 h-5" /> {t("proceedPayment")}
        </Button>
      </div>
    </motion.div>
  );
};

export default Step5Confirmation;
