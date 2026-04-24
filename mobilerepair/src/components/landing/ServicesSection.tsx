import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Smartphone, Battery, Camera, Droplets, Cpu, Plug } from "lucide-react";
import { useLangStore } from "@/store/langStore";

const ServicesSection = () => {
  const { t } = useLangStore();

  const services = [
    { titleKey: "screenRepairTitle", descKey: "screenRepairDesc", priceKey: "screenRepairPrice", tagKey: "mostPopular",
      icon: Smartphone, from: "#3b82f6", to: "#6366f1", glow: "rgba(99,102,241,0.5)",
      img: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&q=80" },
    { titleKey: "batteryTitle", descKey: "batteryDesc", priceKey: "batteryPrice", tagKey: null,
      icon: Battery, from: "#22c55e", to: "#10b981", glow: "rgba(34,197,94,0.5)",
      img: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80" },
    { titleKey: "cameraTitle", descKey: "cameraDesc", priceKey: "cameraPrice", tagKey: null,
      icon: Camera, from: "#8b5cf6", to: "#a855f7", glow: "rgba(139,92,246,0.5)",
      img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80" },
    { titleKey: "waterTitle", descKey: "waterDesc", priceKey: "waterPrice", tagKey: "urgent",
      icon: Droplets, from: "#06b6d4", to: "#0ea5e9", glow: "rgba(6,182,212,0.5)",
      img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80" },
    { titleKey: "softwareTitle", descKey: "softwareDesc", priceKey: "softwarePrice", tagKey: null,
      icon: Cpu, from: "#f97316", to: "#ef4444", glow: "rgba(249,115,22,0.5)",
      img: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=400&q=80" },
    { titleKey: "chargingTitle", descKey: "chargingDesc", priceKey: "chargingPrice", tagKey: null,
      icon: Plug, from: "#ec4899", to: "#f43f5e", glow: "rgba(236,72,153,0.5)",
      img: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80" },
  ] as const;

  return (
    <section className="py-20 md:py-28 relative" style={{ background: "linear-gradient(135deg,#f8fafc 0%,#f1f5f9 50%,#e2e8f0 100%)" }}>
      <div className="container mx-auto px-4">

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-xs font-black px-4 py-2 rounded-full mb-3 border border-indigo-200">
              🔧 {t("whatWeFix")}
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">
              {t("repairsFor")}{" "}
              <span style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {t("everyIssue")}
              </span>
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <Link to="/book" className="inline-flex items-center gap-2 text-sm font-black text-white px-5 py-2.5 rounded-xl transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed)", boxShadow: "0 4px 16px rgba(79,70,229,0.4)" }}>
              {t("getFreeQuote")} <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <motion.div key={svc.titleKey}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-3xl overflow-hidden shadow-md border border-gray-100 group cursor-pointer"
              style={{ transition: "box-shadow 0.3s, transform 0.3s" }}
              onMouseEnter={(e) => (e.currentTarget.style.boxShadow = `0 24px 48px ${svc.glow}`)}
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "")}>

              <div className="relative h-48 overflow-hidden">
                <img src={svc.img} alt={t(svc.titleKey)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                {svc.tagKey && (
                  <span className="absolute top-3 left-3 text-[10px] font-black uppercase tracking-wider text-white px-3 py-1 rounded-full"
                    style={{ background: `linear-gradient(135deg,${svc.from},${svc.to})` }}>
                    {t(svc.tagKey)}
                  </span>
                )}

                <div className="absolute top-3 right-3 w-11 h-11 rounded-2xl flex items-center justify-center shadow-xl"
                  style={{ background: `linear-gradient(135deg,${svc.from},${svc.to})` }}>
                  <svc.icon className="w-5 h-5 text-white" />
                </div>

                <div className="absolute bottom-3 left-3">
                  <span className="text-white font-black text-xl drop-shadow-lg">{t(svc.priceKey)}</span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-base font-black text-gray-900 mb-2">{t(svc.titleKey)}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{t(svc.descKey)}</p>
                <Link to="/book"
                  className="inline-flex items-center gap-1.5 text-xs font-black hover:gap-3 transition-all"
                  style={{ background: `linear-gradient(135deg,${svc.from},${svc.to})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  {t("bookService")} <ArrowUpRight className="w-3.5 h-3.5" style={{ color: svc.from }} />
                </Link>
              </div>

              <div className="h-1 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: `linear-gradient(90deg,${svc.from},${svc.to})` }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
