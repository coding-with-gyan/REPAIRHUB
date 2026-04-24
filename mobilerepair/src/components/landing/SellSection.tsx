import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, IndianRupee, ShieldCheck, Clock,
  Truck, Star, Sparkles, CheckCircle, TrendingUp, Smartphone,
} from "lucide-react";
import { useLangStore } from "@/store/langStore";

const priceCards = [
  { emoji: "📱", brand: "iPhone 13",   storage: "128GB", condition: "Good",      price: "₹28,000" },
  { emoji: "📲", brand: "Galaxy S22",  storage: "256GB", condition: "Excellent", price: "₹24,000" },
  { emoji: "🤳", brand: "Pixel 7",     storage: "128GB", condition: "Fair",      price: "₹16,000" },
  { emoji: "📳", brand: "OnePlus 11",  storage: "256GB", condition: "Good",      price: "₹20,000" },
];

const SellSection = () => {
  const { t, lang } = useLangStore();

  const perks = [
    { icon: IndianRupee, label: lang === "hi" ? "सबसे अच्छी कीमत" : "Best Price",   desc: lang === "hi" ? "बाजार की सर्वोच्च दर" : "Top market rates",     bg: "bg-green-100",  ic: "text-green-600" },
    { icon: ShieldCheck,  label: lang === "hi" ? "डेटा मिटाया"      : "Data Wiped",   desc: lang === "hi" ? "100% सुरक्षित"        : "100% secure wipe",    bg: "bg-blue-100",   ic: "text-blue-600" },
    { icon: Clock,        label: lang === "hi" ? "24 घंटे में ऑफर" : "24hr Offer",   desc: lang === "hi" ? "तेज़ प्रतिक्रिया"     : "Fast response",       bg: "bg-orange-100", ic: "text-orange-600" },
    { icon: Truck,        label: lang === "hi" ? "मुफ्त पिकअप"      : "Free Pickup",  desc: lang === "hi" ? "घर से कलेक्शन"       : "Doorstep collection", bg: "bg-purple-100", ic: "text-purple-600" },
  ];

  const steps = lang === "hi"
    ? [
        { n: "1", text: "अपने डिवाइस की जानकारी ऑनलाइन भरें",   color: "#f97316", bg: "#fff7ed" },
        { n: "2", text: "24 घंटे में कीमत का ऑफर पाएं",          color: "#ec4899", bg: "#fdf2f8" },
        { n: "3", text: "ऑफर स्वीकार करें और पैसे पाएं!",        color: "#8b5cf6", bg: "#f5f3ff" },
      ]
    : [
        { n: "1", text: "Submit your device details online",  color: "#f97316", bg: "#fff7ed" },
        { n: "2", text: "Get a price offer within 24 hours",  color: "#ec4899", bg: "#fdf2f8" },
        { n: "3", text: "Accept & get paid — free pickup!",   color: "#8b5cf6", bg: "#f5f3ff" },
      ];

  const trustBadges = lang === "hi"
    ? ["2,000+ फोन खरीदे", "औसत ₹18,000 दिए", "उसी दिन पिकअप"]
    : ["2,000+ phones bought", "Avg. ₹18,000 paid", "Same-day pickup"];

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-rose-50" />
    <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-orange-300/20 blur-3xl pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-rose-300/20 blur-3xl pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10">

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.6 }}
        className="text-center mb-14"
      >
        <span className="inline-flex items-center gap-2 bg-orange-100 text-orange-600 text-xs font-bold px-4 py-2 rounded-full mb-5 border border-orange-200">
          <Sparkles className="w-3.5 h-3.5" />
          {lang === "hi" ? "पुराना फोन बेचें — तुरंत कैश पाएं" : "Sell Your Old Phone — Get Instant Cash"}
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 leading-tight">
          {lang === "hi" ? "आपका पुराना फोन" : "Your old phone is worth"}
          <span className="block bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent">
            {lang === "hi" ? "सोच से ज़्यादा कीमती है 💰" : "more than you think 💰"}
          </span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-base md:text-lg">
          {lang === "hi"
            ? "पुराने डिवाइस को धूल खाने मत दें। 3 आसान चरणों में बेचें और सबसे अच्छी कीमत पाएं।"
            : "Don't let your old device collect dust. Sell it to us in 3 simple steps and get the best price — guaranteed."}
        </p>
      </motion.div>

      {/* Main split card */}
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="rounded-3xl overflow-hidden shadow-2xl border border-orange-100 bg-white"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">

            {/* LEFT */}
            <div className="p-8 md:p-12 flex flex-col gap-8">

              {/* Perks */}
              <div className="grid grid-cols-2 gap-3">
                {perks.map((p) => (
                  <div key={p.label} className="flex items-center gap-3 bg-gray-50 rounded-2xl p-3 border border-gray-100">
                    <div className={`w-10 h-10 rounded-xl ${p.bg} flex items-center justify-center shrink-0`}>
                      <p.icon className={`w-5 h-5 ${p.ic}`} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{p.label}</p>
                      <p className="text-xs text-gray-500">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Steps */}
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">
                  {lang === "hi" ? "यह कैसे काम करता है" : "How it works"}
                </p>
                <div className="space-y-4">
                  {steps.map((s) => (
                    <div key={s.n} className="flex items-center gap-4 p-3 rounded-xl" style={{ background: s.bg }}>
                      <span className="w-9 h-9 rounded-full text-white text-sm font-bold flex items-center justify-center shrink-0"
                        style={{ background: s.color }}>
                        {s.n}
                      </span>
                      <p className="text-sm font-medium text-gray-700">{s.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-2">
                {trustBadges.map((txt) => (
                  <span key={txt} className="flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
                    <CheckCircle className="w-3.5 h-3.5" /> {txt}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/sell" className="flex-1">
                  <Button size="lg" className="w-full text-white font-semibold rounded-2xl h-12 text-base hover:opacity-90 transition-all"
                    style={{ background: "linear-gradient(135deg,#f97316,#ec4899)", boxShadow: "0 8px 24px rgba(249,115,22,0.35)" }}>
                    <Smartphone className="w-4 h-4 mr-2" />
                    {t("sellMyPhone")} <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link to="/sell">
                  <Button variant="outline" size="lg" className="rounded-2xl border-2 h-12 px-6 text-base font-semibold border-orange-200 text-orange-600 hover:bg-orange-50">
                    {lang === "hi" ? "मुफ्त कोटेशन" : "Get Free Quote"}
                  </Button>
                </Link>
              </div>
            </div>

            {/* RIGHT — gradient panel */}
            <div className="p-8 md:p-10 flex flex-col justify-center"
              style={{ background: "linear-gradient(135deg,#f97316 0%,#ec4899 100%)" }}>

              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-white" />
                <p className="text-white font-bold text-lg">
                  {lang === "hi" ? "लाइव कीमत अनुमान" : "Live Price Estimates"}
                </p>
                <span className="ml-auto flex items-center gap-1.5 bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-green-300 rounded-full animate-pulse" />
                  {lang === "hi" ? "आज अपडेट" : "Updated Today"}
                </span>
              </div>

              <div className="space-y-3">
                {priceCards.map((card, i) => (
                  <motion.div
                    key={card.brand}
                    initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.1 + 0.2 }}
                    className="flex items-center gap-4 rounded-2xl p-4 cursor-default transition-all hover:scale-[1.02]"
                    style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)" }}
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                      style={{ background: "rgba(255,255,255,0.2)" }}>
                      {card.emoji}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-semibold text-sm">{card.brand}</p>
                      <p className="text-white/70 text-xs">{card.storage} · {card.condition}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-white font-bold text-lg">{card.price}</p>
                      <div className="flex items-center gap-1 justify-end">
                        <Star className="w-3 h-3 fill-yellow-300 text-yellow-300" />
                        <span className="text-white/70 text-xs">Best offer</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom CTA inside gradient panel */}
              <Link to="/sell" className="mt-6 block">
                <div className="rounded-2xl p-4 text-center cursor-pointer hover:scale-[1.02] transition-transform"
                  style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.3)" }}>
                  <p className="text-white font-bold text-base mb-1">
                    {lang === "hi" ? "📦 पुराना फोन है?" : "📦 Got an old phone?"}
                  </p>
                  <p className="text-white/80 text-xs">
                    {lang === "hi"
                      ? "60 सेकंड में मुफ्त कीमत जानें"
                      : "Click here to get your free price estimate in 60 seconds"}
                  </p>
                </div>
              </Link>

              <p className="text-white/50 text-xs text-center mt-4">
                {lang === "hi"
                  ? "* नमूना अनुमान · डिवाइस जांच के बाद अंतिम कीमत"
                  : "* Sample estimates · Final price after device inspection"}
              </p>
            </div>

          </div>
        </motion.div>
      </div>

      {/* Bottom brand pills */}
      <motion.div
        initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ delay: 0.3 }}
        className="flex flex-wrap justify-center gap-3 mt-10"
      >
        <p className="w-full text-center text-xs text-muted-foreground mb-1 font-medium uppercase tracking-widest">
          {lang === "hi" ? "हम सभी ब्रांड खरीदते हैं" : "We buy all brands"}
        </p>
        {["🍎 Apple","📱 Samsung","🔍 Google","⚡ OnePlus","🔶 Xiaomi","🟡 Realme","🔵 Vivo","🟢 Oppo"].map((b) => (
          <span key={b} className="text-sm font-semibold bg-white border border-orange-100 shadow-sm px-4 py-2 rounded-full text-gray-700 hover:border-orange-300 hover:shadow-md transition-all cursor-default">
            {b}
          </span>
        ))}
      </motion.div>
    </div>
    </section>
  );
};

export default SellSection;
