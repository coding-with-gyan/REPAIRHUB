import { motion } from "framer-motion";
import { useLangStore } from "@/store/langStore";

const brands = [
  { name: "Apple",   emoji: "🍎", bg: "#f8fafc", text: "#1e293b", border: "#e2e8f0" },
  { name: "Samsung", emoji: "📱", bg: "#eff6ff", text: "#1d4ed8", border: "#bfdbfe" },
  { name: "Google",  emoji: "🔍", bg: "#fef2f2", text: "#dc2626", border: "#fecaca" },
  { name: "OnePlus", emoji: "⚡", bg: "#fff1f2", text: "#be123c", border: "#fecdd3" },
  { name: "Xiaomi",  emoji: "🔶", bg: "#fff7ed", text: "#c2410c", border: "#fed7aa" },
  { name: "Realme",  emoji: "🌟", bg: "#fefce8", text: "#a16207", border: "#fef08a" },
  { name: "Vivo",    emoji: "💙", bg: "#eef2ff", text: "#4338ca", border: "#c7d2fe" },
  { name: "Oppo",    emoji: "💚", bg: "#f0fdf4", text: "#15803d", border: "#bbf7d0" },
];

const BrandsSection = () => {
  const { t } = useLangStore();

  return (
    <section className="py-14 overflow-hidden" style={{ background: "linear-gradient(135deg,#0e7490 0%,#0891b2 50%,#06b6d4 100%)" }}>
      <div className="container mx-auto px-4 mb-8 text-center">
        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <p className="text-xs font-black text-white/70 tracking-[0.3em] uppercase mb-3">{t("weServiceBrands")}</p>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-white/40" />
            <span className="text-2xl">🛠️</span>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-white/40" />
          </div>
        </motion.div>
      </div>

      {/* Row 1 */}
      <div className="flex overflow-hidden mb-3">
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-3 shrink-0">
          {[...brands, ...brands].map((b, i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-2xl px-5 py-3 shrink-0 shadow-md"
              style={{ background: b.bg, border: `1px solid ${b.border}` }}>
              <span className="text-xl">{b.emoji}</span>
              <span className="text-sm font-black" style={{ color: b.text }}>{b.name}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Row 2 reverse */}
      <div className="flex overflow-hidden">
        <motion.div animate={{ x: ["-50%", "0%"] }} transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
          className="flex gap-3 shrink-0">
          {[...brands.slice().reverse(), ...brands.slice().reverse()].map((b, i) => (
            <div key={i} className="flex items-center gap-2.5 rounded-2xl px-5 py-3 shrink-0 shadow-md"
              style={{ background: b.bg, border: `1px solid ${b.border}` }}>
              <span className="text-xl">{b.emoji}</span>
              <span className="text-sm font-black" style={{ color: b.text }}>{b.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BrandsSection;
