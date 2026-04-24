import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle, Wrench, Star, Phone,
  IndianRupee, Shield, Clock, Sparkles, Zap, Battery, Droplets, TrendingUp,
} from "lucide-react";
import { useLangStore } from "@/store/langStore";

const HeroSection = () => {
  const { t, lang } = useLangStore();
  const hi = lang === "hi";

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">

      {/* ── VIDEO — FULL SCREEN CLEAR ── */}
      <video
        autoPlay muted loop playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(0.85) saturate(1.2)" }}
      >
        <source src="/video.mp4" type="video/mp4" />
      </video>

      {/* ── OVERLAY — thin so video is clearly visible ── */}
      <div className="absolute inset-0" style={{
        background: "linear-gradient(to bottom, rgba(0,10,30,0.55) 0%, rgba(0,15,40,0.65) 60%, rgba(0,5,20,0.80) 100%)"
      }} />

      {/* ── BLUE/CYAN GLOW matching tech video ── */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "radial-gradient(ellipse at 20% 40%, rgba(6,182,212,0.18) 0%, transparent 55%), radial-gradient(ellipse at 80% 60%, rgba(59,130,246,0.15) 0%, transparent 55%)"
      }} />

      <div className="relative z-10 container mx-auto px-4 pt-20 pb-8">
        <div className="max-w-3xl mx-auto text-center">

          {/* BADGE */}
          <motion.div
            initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 backdrop-blur-xl text-white text-xs font-bold px-5 py-2.5 rounded-full mb-7 border"
            style={{ background: "rgba(6,182,212,0.15)", borderColor: "rgba(6,182,212,0.4)" }}
          >
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            {t("tagline")}
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
          </motion.div>

          {/* TITLE */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-5"
          >
            {/* Line 1 */}
            <div className="flex items-center justify-center gap-2 flex-wrap mb-2">
              <span className="text-2xl sm:text-3xl md:text-4xl drop-shadow-2xl">🔧</span>
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight drop-shadow-2xl">
                {hi ? "फोन ठीक करें" : "Fix Your Phone"}
              </h1>
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black italic tracking-tight leading-tight drop-shadow-2xl"
                style={{ background: "linear-gradient(90deg,#67e8f9,#22d3ee,#06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {hi ? "तुरंत ⚡" : "Fast ⚡"}
              </h1>
            </div>

            {/* OR */}
            <div className="flex items-center justify-center gap-4 my-3">
              <div className="h-px flex-1 max-w-[80px] sm:max-w-[130px]" style={{ background: "linear-gradient(90deg,transparent,rgba(6,182,212,0.6))" }} />
              <span className="text-cyan-300/70 text-xs font-black uppercase tracking-[0.3em] px-4 py-1 rounded-full border"
                style={{ background: "rgba(6,182,212,0.1)", borderColor: "rgba(6,182,212,0.3)" }}>
                {hi ? "या" : "OR"}
              </span>
              <div className="h-px flex-1 max-w-[80px] sm:max-w-[130px]" style={{ background: "linear-gradient(90deg,rgba(6,182,212,0.6),transparent)" }} />
            </div>

            {/* Line 2 */}
            <div className="flex items-center justify-center gap-2 flex-wrap">
              <span className="text-2xl sm:text-3xl md:text-4xl drop-shadow-2xl">💰</span>
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight drop-shadow-2xl">
                {hi ? "पुराना फोन बेचें" : "Sell Old Phone"}
              </h1>
              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black italic tracking-tight leading-tight drop-shadow-2xl"
                style={{ background: "linear-gradient(90deg,#fb923c,#f97316,#f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {hi ? "कैश पाएं 🔥" : "Get Cash 🔥"}
              </h1>
            </div>
          </motion.div>

          {/* SUBTITLE */}
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.22 }}
            className="text-white/75 text-base md:text-lg leading-relaxed mb-7 max-w-2xl mx-auto"
          >
            {t("heroDesc")}
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.32 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 mb-4"
          >
            {[
              { to: "/book",      label: t("bookBtn"),     icon: <Wrench className="w-4 h-4" />,      bg: "linear-gradient(135deg,#0891b2,#0e7490)", shadow: "0 8px 30px rgba(8,145,178,0.7)" },
              { to: "/sell",      label: t("sellMyPhone"), icon: <IndianRupee className="w-4 h-4" />, bg: "linear-gradient(135deg,#f97316,#ec4899)", shadow: "0 8px 30px rgba(249,115,22,0.7)" },
              { to: "/dashboard", label: t("trackBtn"),    icon: <TrendingUp className="w-4 h-4" />,  bg: "linear-gradient(135deg,#4f46e5,#7c3aed)", shadow: "0 8px 30px rgba(79,70,229,0.6)" },
            ].map((btn) => (
              <motion.div key={btn.to} className="w-full sm:w-auto"
                whileHover={{ y: -6, scale: 1.07 }} whileTap={{ y: 2, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}>
                <Link to={btn.to} className="block w-full sm:w-auto">
                  <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm font-black text-white relative overflow-hidden group"
                    style={{ background: btn.bg, boxShadow: btn.shadow }}>
                    <span className="absolute inset-0 bg-white/0 group-hover:bg-white/15 transition-all rounded-2xl" />
                    {btn.icon}
                    <span>{btn.label}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* CALL */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.42 }}
            whileHover={{ y: -3, scale: 1.04 }} whileTap={{ scale: 0.97 }}
            className="block w-full sm:w-auto sm:inline-block mb-7"
          >
            <a href="tel:+919876543210" className="block w-full sm:w-auto">
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white"
                style={{ background: "linear-gradient(135deg,#22c55e,#16a34a)", boxShadow: "0 6px 22px rgba(34,197,94,0.6)" }}>
                <Phone className="w-4 h-4" />
                {hi ? "📞 कॉल करें: +91 98765 43210" : "📞 Call: +91 98765 43210"}
              </button>
            </a>
          </motion.div>

          {/* TRUST BADGES */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-2 mb-7"
          >
            {[
              { icon: CheckCircle, text: t("warranty"),                         c: "text-green-400",  bg: "rgba(34,197,94,0.15)",  b: "rgba(34,197,94,0.35)" },
              { icon: Shield,      text: t("genuineParts"),                     c: "text-cyan-400",   bg: "rgba(6,182,212,0.15)",  b: "rgba(6,182,212,0.35)" },
              { icon: Clock,       text: t("sameDay"),                          c: "text-orange-400", bg: "rgba(249,115,22,0.15)", b: "rgba(249,115,22,0.35)" },
              { icon: Zap,         text: hi ? "30 मिनट में" : "30 Min Repair", c: "text-yellow-400", bg: "rgba(234,179,8,0.15)",  b: "rgba(234,179,8,0.35)" },
            ].map((item) => (
              <span key={item.text}
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full text-white backdrop-blur-sm"
                style={{ background: item.bg, border: `1px solid ${item.b}` }}>
                <item.icon className={`w-3.5 h-3.5 ${item.c}`} />
                {item.text}
              </span>
            ))}
          </motion.div>

          {/* SOCIAL PROOF */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.58 }}
            className="flex items-center justify-center gap-4 pt-6 border-t"
            style={{ borderColor: "rgba(6,182,212,0.2)" }}
          >
            <div className="flex -space-x-2.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <img key={n} src={`https://i.pravatar.cc/40?img=${n}`} alt=""
                  className="w-9 h-9 rounded-full border-2 object-cover" style={{ borderColor: "rgba(6,182,212,0.4)" }} />
              ))}
            </div>
            <div className="text-left">
              <div className="flex gap-0.5 mb-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />)}
              </div>
              <p className="text-xs text-white/65">
                <span className="font-black text-white">15,000+</span>{" "}
                {hi ? "खुश ग्राहक • 4.9★ रेटिंग" : "happy customers • 4.9★ rating"}
              </p>
            </div>
          </motion.div>
        </div>

        {/* QUICK SERVICE CARDS */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12 max-w-3xl mx-auto"
        >
          {[
            { icon: <span className="text-3xl">📱</span>,               label: hi ? "स्क्रीन मरम्मत" : "Screen Repair",  price: "₹999",   bg: "rgba(8,145,178,0.35)",  b: "rgba(6,182,212,0.55)",  link: "/book" },
            { icon: <Battery className="w-7 h-7 text-green-400" />,     label: hi ? "बैटरी बदलें"    : "Battery Swap",   price: "₹599",   bg: "rgba(34,197,94,0.35)",  b: "rgba(34,197,94,0.55)",  link: "/book" },
            { icon: <Droplets className="w-7 h-7 text-blue-400" />,     label: hi ? "पानी से नुकसान" : "Water Damage",   price: "₹1,199", bg: "rgba(59,130,246,0.35)", b: "rgba(59,130,246,0.55)", link: "/book" },
            { icon: <span className="text-3xl">💰</span>,               label: hi ? "फोन बेचें"      : "Sell My Phone",  price: hi ? "₹28k तक" : "Up to ₹28k", bg: "rgba(249,115,22,0.35)", b: "rgba(249,115,22,0.55)", link: "/sell" },
          ].map((card) => (
            <motion.div key={card.label}
              whileHover={{ y: -8, scale: 1.05 }} whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}>
              <Link to={card.link}>
                <div className="rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer backdrop-blur-md text-center transition-all"
                  style={{ background: card.bg, border: `1px solid ${card.b}` }}>
                  {card.icon}
                  <p className="text-sm font-black text-white leading-tight">{card.label}</p>
                  <p className="text-xs font-bold text-white/60">{hi ? "से " : "from "}{card.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
