import { motion } from "framer-motion";
import { Star, Quote, ThumbsUp } from "lucide-react";
import { useLangStore } from "@/store/langStore";

const TestimonialsSection = () => {
  const { t, lang } = useLangStore();
  const hi = lang === "hi";

  const testimonials = [
    { nameKey: "t1name", textKey: "t1text", device: "iPhone 15 Pro", rating: 5, avatar: "https://i.pravatar.cc/80?img=1", from: "#3b82f6", to: "#8b5cf6", tag: hi ? "स्क्रीन मरम्मत" : "Screen Repair" },
    { nameKey: "t2name", textKey: "t2text", device: "Pixel 8",       rating: 5, avatar: "https://i.pravatar.cc/80?img=5", from: "#06b6d4", to: "#3b82f6", tag: hi ? "पानी से नुकसान" : "Water Damage" },
    { nameKey: "t3name", textKey: "t3text", device: "Galaxy S24",    rating: 4, avatar: "https://i.pravatar.cc/80?img=3", from: "#8b5cf6", to: "#ec4899", tag: hi ? "कैमरा ठीक"     : "Camera Fix" },
    { nameKey: "t4name", textKey: "t4text", device: "Galaxy S21",    rating: 5, avatar: "https://i.pravatar.cc/80?img=7", from: "#f97316", to: "#ef4444", tag: hi ? "बैटरी बदलें"   : "Battery Swap" },
  ] as const;

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" style={{ background: "linear-gradient(135deg,#020617 0%,#0c1445 50%,#020617 100%)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse at 30% 50%,rgba(139,92,246,0.12) 0%,transparent 60%),radial-gradient(ellipse at 70% 50%,rgba(249,115,22,0.1) 0%,transparent 60%)" }} />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-yellow-400/15 text-yellow-300 text-xs font-black px-5 py-2.5 rounded-full mb-5 border border-yellow-400/25">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            {t("reviewsLabel")}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white mb-3">
            {t("peopleLike")}{" "}
            <span style={{ background: "linear-gradient(90deg,#fde68a,#fbbf24,#f59e0b)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {t("likeUs")} ❤️
            </span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto text-sm">{t("reviewsDesc")}</p>
          <div className="inline-flex items-center gap-3 mt-5 bg-white/8 backdrop-blur-sm border border-white/15 rounded-2xl px-5 py-3">
            <div className="flex gap-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />)}</div>
            <span className="text-sm font-black text-white">{t("avgRating")}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {testimonials.map((item, i) => (
            <motion.div key={item.nameKey}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl border border-gray-100 p-6 relative overflow-hidden cursor-default shadow-2xl">

              {/* Top gradient bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-3xl"
                style={{ background: `linear-gradient(90deg,${item.from},${item.to})` }} />

              {/* Quote */}
              <div className="absolute top-5 right-5 w-10 h-10 rounded-xl flex items-center justify-center opacity-10"
                style={{ background: `linear-gradient(135deg,${item.from},${item.to})` }}>
                <Quote className="w-5 h-5 text-white" />
              </div>

              {/* Tag */}
              <span className="inline-flex items-center text-[10px] font-black uppercase tracking-wider text-white px-3 py-1 rounded-full mb-3"
                style={{ background: `linear-gradient(135deg,${item.from},${item.to})` }}>
                {item.tag}
              </span>

              {/* Stars */}
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className={`w-4 h-4 ${j < item.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} />
                ))}
              </div>

              <p className="text-sm text-gray-600 leading-relaxed mb-5 pr-8">"{t(item.textKey)}"</p>

              <div className="flex items-center gap-3">
                <div className="p-0.5 rounded-full" style={{ background: `linear-gradient(135deg,${item.from},${item.to})` }}>
                  <img src={item.avatar} alt={t(item.nameKey)} className="w-11 h-11 rounded-full object-cover border-2 border-white" />
                </div>
                <div>
                  <p className="font-black text-sm text-gray-900">{t(item.nameKey)}</p>
                  <p className="text-xs text-gray-500">{item.device}</p>
                </div>
                <div className="ml-auto flex items-center gap-1 bg-green-50 text-green-700 text-xs font-bold px-2.5 py-1 rounded-full border border-green-200">
                  <ThumbsUp className="w-3 h-3" /> {hi ? "सत्यापित" : "Verified"}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
