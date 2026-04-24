import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone, Wrench, IndianRupee, Zap, CheckCircle } from "lucide-react";
import { useLangStore } from "@/store/langStore";

const CTASection = () => {
  const { t, lang } = useLangStore();
  const hi = lang === "hi";

  return (
    <section className="py-16 md:py-24" style={{ background: "linear-gradient(135deg,#f8fafc 0%,#f1f5f9 100%)" }}>
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* LEFT — Book Repair */}
            <div className="relative p-10 md:p-14 overflow-hidden flex flex-col gap-6"
              style={{ background: "linear-gradient(135deg,#4f46e5 0%,#7c3aed 100%)" }}>
              <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
              <div className="absolute bottom-4 right-6 text-8xl opacity-[0.07] select-none pointer-events-none">🔧</div>

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-black px-4 py-2 rounded-full mb-5">
                  <Wrench className="w-3.5 h-3.5" /> {t("sameDayAvail")}
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-3 leading-tight">{t("ctaTitle")}</h2>
                <p className="text-white/70 text-sm leading-relaxed mb-6">{t("ctaDesc")}</p>

                <div className="flex flex-col gap-2.5 mb-7">
                  {[t("warranty"), t("genuineParts"), t("sameDay")].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-white/85">
                      <CheckCircle className="w-4 h-4 text-green-300 shrink-0" /> {item}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.div whileHover={{ y: -4, scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/book">
                      <button className="inline-flex items-center gap-2 bg-white text-indigo-700 font-black px-7 py-3.5 rounded-2xl text-sm shadow-xl hover:shadow-2xl transition-all">
                        <Wrench className="w-4 h-4" /> {t("bookRepairBtn")} <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -4, scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <a href="tel:+919876543210">
                      <button className="inline-flex items-center gap-2 bg-white/15 text-white font-bold px-7 py-3.5 rounded-2xl text-sm border border-white/25 hover:bg-white/25 transition-all">
                        <Phone className="w-4 h-4" /> +91 98765 43210
                      </button>
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* RIGHT — Sell Phone */}
            <div className="relative p-10 md:p-14 overflow-hidden flex flex-col gap-6"
              style={{ background: "linear-gradient(135deg,#f97316 0%,#ec4899 100%)" }}>
              <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
              <div className="absolute bottom-4 right-6 text-8xl opacity-[0.07] select-none pointer-events-none">💰</div>

              <div className="relative z-10">
                <span className="inline-flex items-center gap-2 bg-white/20 text-white text-xs font-black px-4 py-2 rounded-full mb-5">
                  <IndianRupee className="w-3.5 h-3.5" /> {hi ? "तुरंत कैश पाएं" : "Get Instant Cash"}
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-white mb-3 leading-tight">
                  {hi ? "पुराना फोन है? 📱" : "Got an old phone? 📱"}
                </h2>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  {hi ? "अपना पुराना फोन हमें बेचें और तुरंत सबसे अच्छी कीमत पाएं। मुफ्त पिकअप, सुरक्षित डेटा वाइप।"
                      : "Sell your old device and get the best price instantly. Free pickup & secure data wipe guaranteed."}
                </p>

                <div className="flex flex-col gap-2.5 mb-7">
                  {[
                    hi ? "सबसे अच्छी बाजार कीमत" : "Best market price guaranteed",
                    hi ? "मुफ्त डोरस्टेप पिकअप"  : "Free doorstep pickup",
                    hi ? "24 घंटे में ऑफर"        : "Offer within 24 hours",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2.5 text-sm text-white/85">
                      <CheckCircle className="w-4 h-4 text-yellow-300 shrink-0" /> {item}
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <motion.div whileHover={{ y: -4, scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/sell">
                      <button className="inline-flex items-center gap-2 bg-white text-orange-600 font-black px-7 py-3.5 rounded-2xl text-sm shadow-xl hover:shadow-2xl transition-all">
                        <IndianRupee className="w-4 h-4" /> {t("sellMyPhone")} <Zap className="w-4 h-4" />
                      </button>
                    </Link>
                  </motion.div>
                  <motion.div whileHover={{ y: -4, scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                    <Link to="/sell">
                      <button className="inline-flex items-center gap-2 bg-white/15 text-white font-bold px-7 py-3.5 rounded-2xl text-sm border border-white/25 hover:bg-white/25 transition-all">
                        {hi ? "मुफ्त कोटेशन" : "Get Free Quote"} <ArrowRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
