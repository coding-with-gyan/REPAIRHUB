import { motion } from "framer-motion";
import { Smartphone, Star, Clock, Award, TrendingUp, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLangStore } from "@/store/langStore";

const StatsSection = () => {
  const { t, lang } = useLangStore();
  const hi = lang === "hi";

  const stats = [
    { value: "15,000+", label: t("devicesFixed"),    icon: Smartphone, from: "#60a5fa", to: "#818cf8", emoji: "📱" },
    { value: "98%",     label: t("satisfactionRate"), icon: Star,       from: "#fbbf24", to: "#f97316", emoji: "⭐" },
    { value: "30 min",  label: t("avgRepairTime"),    icon: Clock,      from: "#34d399", to: "#10b981", emoji: "⚡" },
    { value: "5 Yrs",   label: t("inBusiness"),       icon: Award,      from: "#a78bfa", to: "#8b5cf6", emoji: "🏆" },
  ] as const;

  return (
    <section className="py-16 relative overflow-hidden" style={{ background: "linear-gradient(135deg,#0c1445 0%,#0a2463 50%,#0c1445 100%)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse at 0% 50%,rgba(99,102,241,0.2) 0%,transparent 60%),radial-gradient(ellipse at 100% 50%,rgba(249,115,22,0.15) 0%,transparent 60%)" }} />
      <div className="container mx-auto px-4 relative z-10">

        {/* Section Title */}
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-bold px-4 py-2 rounded-full border border-white/20">
            📊 {hi ? "हमारी उपलब्धियां" : "Our Achievements"}
          </span>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.03 }}
              className="relative rounded-2xl p-5 flex flex-col items-center text-center cursor-default transition-all border"
              style={{ background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.12)", backdropFilter: "blur(10px)" }}>
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 shadow-xl"
                style={{ background: `linear-gradient(135deg,${s.from},${s.to})` }}>
                <s.icon className="w-7 h-7 text-white" />
              </div>
              <p className="text-3xl font-black text-white tracking-tight mb-1">{s.value}</p>
              <p className="text-xs text-white/55 font-medium">{s.label}</p>
              <span className="absolute top-3 right-3 text-lg opacity-40">{s.emoji}</span>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
          className="rounded-2xl px-5 py-4 flex flex-wrap items-center gap-3 border border-white/10"
          style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(10px)" }}>
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <TrendingUp className="w-4 h-4 text-yellow-400" />
            {hi ? "🔥 आज ट्रेंडिंग" : "🔥 Trending Today"}
          </div>
          <div className="flex flex-wrap gap-2 flex-1">
            {[
              { label: hi ? "📱 स्क्रीन — ₹999" : "📱 Screen — ₹999", link: "/book" },
              { label: hi ? "🔋 बैटरी — ₹599"   : "🔋 Battery — ₹599", link: "/book" },
              { label: hi ? "💰 iPhone 13 बेचें" : "💰 Sell iPhone 13", link: "/sell" },
              { label: hi ? "💧 पानी — ₹1,199"  : "💧 Water — ₹1,199", link: "/book" },
            ].map((item) => (
              <Link key={item.label} to={item.link}>
                <span className="text-xs font-semibold text-gray-800 bg-white px-3 py-1.5 rounded-full hover:bg-yellow-50 transition-all cursor-pointer shadow-sm">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
          <Link to="/book" className="hidden md:flex items-center gap-1 text-xs font-bold text-white/60 hover:text-white transition-all">
            {hi ? "सभी देखें" : "View all"} <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
