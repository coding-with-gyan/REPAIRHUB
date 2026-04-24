import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useBookingStore } from "@/store/bookingStore";
import { useLangStore } from "@/store/langStore";
import {
  ArrowRight, ArrowLeft, Calendar, Clock, User, Smartphone,
  AlertCircle, IndianRupee, MapPin, Mail, Phone, CheckCircle,
  Wrench, Package, Shield, Zap,
} from "lucide-react";
import { format, addDays, isSameDay } from "date-fns";

const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour <= 18; hour++) {
    slots.push(`${hour.toString().padStart(2, "0")}:00`);
    if (hour !== 18) slots.push(`${hour.toString().padStart(2, "0")}:30`);
  }
  return slots;
};
const timeSlots = generateTimeSlots();

const partsCost: Record<string, number> = { "Screen Damage": 1299, "Battery Issues": 499, "Camera Problems": 649, "Water Damage": 1499, "Software Issues": 0, "Other": 599 };
const labourCost: Record<string, number> = { "Screen Damage": 400, "Battery Issues": 200, "Camera Problems": 250, "Water Damage": 600, "Software Issues": 499, "Other": 300 };
const brandPremium: Record<string, number> = { "Apple": 500, "Samsung": 200, "Google": 300, "OnePlus": 100, "Xiaomi": 0, "Other": 0 };
const severityExtra: Record<string, number> = { "minor": 0, "moderate": 100, "severe": 250, "critical": 400 };
const conditionDiscount: Record<string, number> = { "excellent": 0, "good": 0, "fair": 50, "poor": 100 };
const GST_RATE = 0.18;

const Step4ScheduleSummary = () => {
  const { userInfo, deviceInfo, problemInfo, scheduleInfo, setScheduleInfo, setStep, estimatedCost } = useBookingStore();
  const { t } = useLangStore();
  const [selectedDate, setSelectedDate] = useState(scheduleInfo.date);
  const [selectedTime, setSelectedTime] = useState(scheduleInfo.time);

  const dates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));
  const parts = partsCost[problemInfo.type] ?? 599;
  const labour = labourCost[problemInfo.type] ?? 300;
  const premium = brandPremium[deviceInfo.brand] ?? 0;
  const sevExtra = severityExtra[problemInfo.severity] ?? 0;
  const condDisc = conditionDiscount[deviceInfo.condition] ?? 0;
  const subtotal = parts + labour + premium + sevExtra - condDisc;
  const gst = Math.round(subtotal * GST_RATE);
  const total = subtotal + gst;

  const priceRows = [
    { icon: Package, label: t("parts"), desc: problemInfo.type, amount: parts, color: "text-blue-500", bg: "bg-blue-500/10" },
    { icon: Wrench, label: t("labour"), desc: t("techContact"), amount: labour, color: "text-purple-500", bg: "bg-purple-500/10" },
    ...(premium > 0 ? [{ icon: Smartphone, label: t("brandPremium"), desc: deviceInfo.brand, amount: premium, color: "text-orange-500", bg: "bg-orange-500/10" }] : []),
    ...(sevExtra > 0 ? [{ icon: Zap, label: t("severitySurcharge"), desc: problemInfo.severity, amount: sevExtra, color: "text-red-500", bg: "bg-red-500/10" }] : []),
    ...(condDisc > 0 ? [{ icon: CheckCircle, label: t("conditionDiscount"), desc: deviceInfo.condition, amount: -condDisc, color: "text-green-500", bg: "bg-green-500/10" }] : []),
  ];

  const handleContinue = () => { setScheduleInfo({ date: selectedDate, time: selectedTime }); setStep(5); };
  const isValid = selectedDate && selectedTime;

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">{t("scheduleReview")}</h2>
        <p className="text-muted-foreground">{t("pickTime")}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-4 order-2 lg:order-1">

          {/* Customer Info */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
              <User className="w-4 h-4" /> {t("customer")}
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2"><User className="w-4 h-4 text-primary shrink-0" /><span className="font-semibold">{userInfo.fullName}</span></div>
              <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-muted-foreground shrink-0" /><span className="text-sm text-muted-foreground">{userInfo.email}</span></div>
              <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-muted-foreground shrink-0" /><span className="text-sm text-muted-foreground">{userInfo.phone}</span></div>
              <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-muted-foreground shrink-0" /><span className="text-sm text-muted-foreground">{userInfo.address}</span></div>
            </div>
          </div>

          {/* Device Info */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
              <Smartphone className="w-4 h-4" /> {t("device")}
            </h3>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: t("brand"), value: deviceInfo.brand },
                { label: t("model"), value: deviceInfo.model },
                { label: t("deviceCondition"), value: deviceInfo.condition },
              ].map(f => (
                <div key={f.label} className="bg-muted/50 rounded-xl p-3 text-center">
                  <p className="text-xs text-muted-foreground mb-1">{f.label}</p>
                  <p className="font-semibold text-sm capitalize">{f.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Problem Info */}
          <div className="bg-card rounded-2xl border border-border p-5">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> {t("issueType")}
            </h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("issueType")}</span>
                <span className="font-semibold text-sm">{problemInfo.type}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("severityLevel")}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full capitalize ${
                  problemInfo.severity === "critical" ? "bg-red-100 text-red-700" :
                  problemInfo.severity === "severe" ? "bg-orange-100 text-orange-700" :
                  problemInfo.severity === "moderate" ? "bg-yellow-100 text-yellow-700" : "bg-green-100 text-green-700"
                }`}>{problemInfo.severity}</span>
              </div>
              <div className="bg-muted/50 rounded-xl p-3 mt-2">
                <p className="text-xs text-muted-foreground mb-1">{t("issueDesc")}</p>
                <p className="text-sm">{problemInfo.description}</p>
              </div>
            </div>
          </div>

          {/* Price Breakdown */}
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="p-5 border-b border-border flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">{t("quickSummary")}</h3>
            </div>
            <div className="p-5 space-y-3">
              {priceRows.map((row) => (
                <div key={row.label} className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg ${row.bg} flex items-center justify-center shrink-0`}>
                    <row.icon className={`w-4 h-4 ${row.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{row.label}</p>
                    <p className="text-xs text-muted-foreground">{row.desc}</p>
                  </div>
                  <span className={`font-semibold text-sm ${row.amount < 0 ? "text-green-600" : ""}`}>
                    {row.amount < 0 ? "-" : "+"}₹{Math.abs(row.amount)}
                  </span>
                </div>
              ))}
              <div className="border-t border-dashed border-border pt-3 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{t("subtotal")}</span>
                <span className="font-semibold">₹{subtotal}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">{t("gst")}</span>
                </div>
                <span className="text-sm text-muted-foreground">+₹{gst}</span>
              </div>
              <div className="border-t border-border pt-3 flex items-center justify-between bg-primary/5 rounded-xl px-4 py-3 -mx-1">
                <div>
                  <p className="font-bold text-base">{t("totalEstimated")}</p>
                  <p className="text-xs text-muted-foreground">{t("inclGst")}</p>
                </div>
                <span className="text-3xl font-bold text-gradient">₹{total}</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Date & Time */}
        <div className="space-y-6 order-1 lg:order-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-2xl border border-border p-5">
            <Label className="text-base font-semibold mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" /> {t("selectDate")}
            </Label>
            <div className="grid grid-cols-4 md:grid-cols-7 gap-2 mt-3">
              {dates.map((date) => {
                const dateStr = format(date, "yyyy-MM-dd");
                const isSelected = selectedDate === dateStr;
                const isToday = isSameDay(date, new Date());
                return (
                  <motion.button key={dateStr} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedDate(dateStr)}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${isSelected ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                    <span className="text-xs text-muted-foreground block">{format(date, "EEE")}</span>
                    <span className="text-lg font-semibold block">{format(date, "d")}</span>
                    {isToday && <span className="text-xs text-primary">{t("track")}</span>}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {selectedDate && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-2xl border border-border p-5">
              <Label className="text-base font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" /> {t("selectTime")}
              </Label>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-2 max-h-52 overflow-y-auto mt-3">
                {timeSlots.map((time) => (
                  <motion.button key={time} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-lg border-2 text-center transition-all ${selectedTime === time ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                    <span className="font-medium text-sm">{time}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {selectedDate && selectedTime && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-green-700">{t("slotSelected")}</p>
                <p className="text-xs text-green-600">{format(new Date(selectedDate), "EEEE, MMMM d, yyyy")} at {selectedTime}</p>
              </div>
            </motion.div>
          )}

          <div className="bg-gradient-to-br from-primary/10 to-blue-500/10 border border-primary/20 rounded-2xl p-5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">{t("quickSummary")}</p>
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">{t("parts")}</span><span className="font-medium">₹{parts}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">{t("labour")}</span><span className="font-medium">₹{labour}</span></div>
              {premium > 0 && <div className="flex justify-between"><span className="text-muted-foreground">{t("brandPremium")}</span><span className="font-medium">₹{premium}</span></div>}
              {sevExtra > 0 && <div className="flex justify-between"><span className="text-muted-foreground">{t("severitySurcharge")}</span><span className="font-medium">₹{sevExtra}</span></div>}
              {condDisc > 0 && <div className="flex justify-between"><span className="text-muted-foreground">{t("conditionDiscount")}</span><span className="font-medium text-green-600">-₹{condDisc}</span></div>}
              <div className="flex justify-between"><span className="text-muted-foreground">{t("gst")}</span><span className="font-medium">₹{gst}</span></div>
              <div className="border-t border-primary/20 pt-2 flex justify-between">
                <span className="font-bold">{t("totalEstimated")}</span>
                <span className="font-bold text-primary text-lg">₹{total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-4 pt-8">
        <Button variant="outline" size="lg" onClick={() => setStep(3)} className="flex-1">
          <ArrowLeft className="mr-2 w-5 h-5" /> {t("back")}
        </Button>
        <Button size="lg" onClick={handleContinue} disabled={!isValid} className="flex-1 gradient-primary shadow-glow disabled:opacity-50">
          {t("reviewConfirm")} <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </div>
    </motion.div>
  );
};

export default Step4ScheduleSummary;
