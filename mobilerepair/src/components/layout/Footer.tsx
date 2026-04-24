import { Link } from "react-router-dom";
import { Wrench, Phone, Mail, MapPin, IndianRupee, ArrowRight } from "lucide-react";
import { useLangStore } from "@/store/langStore";

const Footer = () => {
  const { t, lang } = useLangStore();

  return (
    <footer className="relative overflow-hidden" style={{ background: "linear-gradient(135deg,#020617 0%,#0c1445 50%,#020617 100%)" }}>
      {/* Glow blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none" style={{ background: "#0891b2" }} />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "#f97316" }} />

      <div className="container mx-auto px-4 py-14 md:py-20 relative z-10">

        {/* Top CTA strip */}
        <div className="rounded-2xl p-6 md:p-8 mb-14 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10"
          style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)" }}>
          <div className="text-center md:text-left">
            <p className="text-white font-extrabold text-lg md:text-xl lg:text-2xl mb-1">
              🔧 {t("ctaTitle")}
            </p>
            <p className="text-white/50 text-sm">{t("sameDayAvail")} &middot; {lang === "hi" ? "₹399 से शुरू" : "Starting ₹399"}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link to="/book">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white hover:opacity-90 hover:-translate-y-0.5 transition-all"
                style={{ background: "linear-gradient(135deg,#0891b2,#0e7490)", boxShadow: "0 4px 16px rgba(8,145,178,0.4)" }}>
                <Wrench className="w-4 h-4" /> {t("bookRepairBtn")} <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
            <Link to="/sell">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white hover:opacity-90 hover:-translate-y-0.5 transition-all"
                style={{ background: "linear-gradient(135deg,#f97316,#ec4899)", boxShadow: "0 4px 16px rgba(249,115,22,0.4)" }}>
                <IndianRupee className="w-4 h-4" /> {t("sellMyPhone")}
              </button>
            </Link>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                style={{ background: "linear-gradient(135deg,#0891b2,#0e7490)" }}>
                <Wrench className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-extrabold text-white">
                repair<span style={{ background: "linear-gradient(135deg,#818cf8,#c084fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>hub</span>
              </span>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed mb-5">{t("footerDesc")}</p>
            {/* Social icons */}
            <div className="flex gap-2">
              {["📘", "📸", "🐦", "▶️"].map((icon, i) => (
                <button key={i} className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-sm transition-all hover:-translate-y-0.5">
                  {icon}
                </button>
              ))}
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">{t("company")}</h4>
            <ul className="space-y-2.5">
              {(["about", "careers", "blog", "press"] as const).map(key => (
                <li key={key}>
                  <Link to="#" className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-primary transition-colors" />
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">{t("services")}</h4>
            <ul className="space-y-2.5">
              {(["screenRepairF", "batterySwapF", "waterDamageF", "softwareFixF"] as const).map(key => (
                <li key={key}>
                  <Link to="/book" className="text-sm text-white/60 hover:text-white transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-primary transition-colors" />
                    {t(key)}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/sell" className="text-sm text-orange-400 hover:text-orange-300 transition-colors flex items-center gap-1.5 font-semibold">
                  <IndianRupee className="w-3 h-3" /> {t("sellPhone")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">{t("contact")}</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+919876543210" className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors group">
                  <div className="w-7 h-7 rounded-lg bg-green-500/20 flex items-center justify-center shrink-0 group-hover:bg-green-500/30 transition-colors">
                    <Phone className="w-3.5 h-3.5 text-green-400" />
                  </div>
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="mailto:support@repairhub.in" className="flex items-center gap-2.5 text-sm text-white/60 hover:text-white transition-colors group">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0 group-hover:bg-blue-500/30 transition-colors">
                    <Mail className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  support@repairhub.in
                </a>
              </li>
              <li>
                <div className="flex items-center gap-2.5 text-sm text-white/60">
                  <div className="w-7 h-7 rounded-lg bg-red-500/20 flex items-center justify-center shrink-0">
                    <MapPin className="w-3.5 h-3.5 text-red-400" />
                  </div>
                  MG Road, Bengaluru
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30">© {new Date().getFullYear()} RepairHub. {t("allRights")}</p>
          <div className="flex gap-5">
            <Link to="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">{t("privacy")}</Link>
            <Link to="#" className="text-xs text-white/30 hover:text-white/60 transition-colors">{t("terms")}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
