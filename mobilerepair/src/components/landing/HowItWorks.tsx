import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, Wrench, PackageCheck, Smile } from "lucide-react";
import { useLangStore } from "@/store/langStore";

const steps = [
  {
    icon: ClipboardList, num: "01", emoji: "📋",
    from: "#3b82f6", to: "#6366f1",
    en: { title: "Book Online", desc: "Fill in your details in under 2 minutes. Choose device, issue & time slot." },
    hi: { title: "ऑनलाइन बुक करें", desc: "2 मिनट में जानकारी भरें। डिवाइस, समस्या और समय चुनें।" },
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80",
  },
  {
    icon: Wrench, num: "02", emoji: "🔧",
    from: "#8b5cf6", to: "#a855f7",
    en: { title: "We Diagnose", desc: "Certified technician inspects your device and confirms the repair plan." },
    hi: { title: "हम जांच करते हैं", desc: "प्रमाणित तकनीशियन आपके डिवाइस की जांच करता है।" },
    img: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&q=80",
  },
  {
    icon: PackageCheck, num: "03", emoji: "⚡",
    from: "#22c55e", to: "#10b981",
    en: { title: "Quick Repair", desc: "Fixed with genuine parts. Most repairs done in just 30–60 minutes." },
    hi: { title: "त्वरित मरम्मत", desc: "असली पुर्जों से ठीक। अधिकांश मरम्मत 30–60 मिनट में।" },
    img: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&q=80",
  },
  {
    icon: Smile, num: "04", emoji: "😊",
    from: "#f97316", to: "#ec4899",
    en: { title: "Pick Up & Pay", desc: "Collect your device and pay only when you're 100% satisfied." },
    hi: { title: "लें और भुगतान करें", desc: "डिवाइस लें और 100% संतुष्ट होने पर भुगतान करें।" },
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80",
  },
];

const HowItWorks = () => {
  const { lang } = useLangStore();
  const hi = lang === "hi";

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" style={{ background: "linear-gradient(135deg,#020617 0%,#0c1445 50%,#020617 100%)" }}>
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(ellipse at 10% 50%,rgba(99,102,241,0.25) 0%,transparent 55%),radial-gradient(ellipse at 90% 50%,rgba(249,115,22,0.2) 0%,transparent 55%)" }} />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16">
          <span className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-bold px-5 py-2.5 rounded-full mb-5 border border-white/20">
            ⚙️ {hi ? "यह कैसे काम करता है" : "How It Works"}
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-white mb-3">
            {hi ? "4 आसान चरणों में " : "Repair in "}
            <span style={{ background: "linear-gradient(90deg,#818cf8,#c084fc,#f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {hi ? "मरम्मत 🔧" : "4 Easy Steps 🔧"}
            </span>
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto">
            {hi ? "बुकिंग से लेकर डिलीवरी तक — हर कदम आसान और पारदर्शी" : "From booking to delivery — every step simple and transparent"}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {/* Connector */}
          <div className="hidden lg:block absolute top-20 left-[12.5%] right-[12.5%] h-0.5 z-0"
            style={{ background: "linear-gradient(90deg,#3b82f6,#8b5cf6,#22c55e,#f97316)", opacity: 0.4 }} />

          {steps.map((step, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="relative rounded-3xl overflow-hidden group z-10 border border-white/10"
              style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)" }}>

              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <img src={step.img} alt={step.en.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                {/* Icon badge */}
                <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl z-10"
                  style={{ background: `linear-gradient(135deg,${step.from},${step.to})` }}>
                  <step.icon className="w-6 h-6 text-white" />
                </div>

                {/* Step number */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                  <span className="text-xs font-black text-white">{step.num}</span>
                </div>

                {/* Emoji */}
                <div className="absolute bottom-4 right-4 text-3xl">{step.emoji}</div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="text-xs font-black mb-2"
                  style={{ background: `linear-gradient(135deg,${step.from},${step.to})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  {hi ? `चरण ${step.num}` : `Step ${step.num}`}
                </div>
                <h3 className="font-black text-base text-white mb-2">{hi ? step.hi.title : step.en.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{hi ? step.hi.desc : step.en.desc}</p>
              </div>

              {/* Bottom bar */}
              <div className="h-1" style={{ background: `linear-gradient(90deg,${step.from},${step.to})` }} />
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mt-12">
          <motion.div whileHover={{ y: -4, scale: 1.05 }} whileTap={{ scale: 0.97 }} className="inline-block">
            <Link to="/book">
              <button className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-sm font-black text-white"
                style={{ background: "linear-gradient(135deg,#4f46e5,#7c3aed)", boxShadow: "0 8px 28px rgba(79,70,229,0.6)" }}>
                <Wrench className="w-4 h-4" />
                {hi ? "अभी बुक करें" : "Book a Repair Now"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
