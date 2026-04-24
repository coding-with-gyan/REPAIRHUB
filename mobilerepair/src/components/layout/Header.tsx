import { Link, useLocation } from "react-router-dom";
import { Menu, X, Wrench, Languages, IndianRupee } from "lucide-react";
import { useState, useEffect } from "react";
import { useLangStore } from "@/store/langStore";

const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { lang, setLang, bannerDismissed, t } = useLangStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/",            label: t("home"),        emoji: "🏠" },
    { href: "/book",        label: t("bookRepair"),   emoji: "🔧" },
    { href: "/sell",        label: t("sellPhone"),    emoji: "💰" },
    { href: "/track-sell",  label: lang === "hi" ? "बेचने की स्थिति" : "Track Sell", emoji: "📦" },
    { href: "/dashboard",   label: t("trackRepair"),  emoji: "📍" },
    { href: "/admin/login", label: t("admin"),        emoji: "🔐" },
  ];

  const topOffset = !bannerDismissed ? "top-10" : "top-0";
  const isHome = location.pathname === "/";
  const solid = scrolled || !isHome;

  return (
    <header className={`fixed left-0 right-0 z-50 transition-all duration-300 ${topOffset} ${
      solid
        ? "bg-white/95 backdrop-blur-xl border-b border-cyan-100 shadow-lg shadow-cyan-900/5"
        : "bg-transparent"
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"
              style={{ background: "linear-gradient(135deg,#0891b2,#0e7490)", boxShadow: "0 4px 14px rgba(8,145,178,0.5)" }}>
              <Wrench style={{ width: 18, height: 18 }} className="text-white" />
            </div>
            <span className="text-lg font-extrabold tracking-tight">
              <span className={solid ? "text-gray-900" : "text-white"}>repair</span>
              <span style={{ background: "linear-gradient(135deg,#06b6d4,#0891b2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = location.pathname === link.href;
              return (
                <Link key={link.href} to={link.href}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? "bg-cyan-100 text-cyan-700"
                      : solid
                        ? "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}>
                  <span className="text-base">{link.emoji}</span>
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-2">
            <button onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                solid ? "border-gray-200 text-gray-600 hover:bg-gray-50" : "border-white/20 text-white/80 hover:bg-white/10"
              }`}>
              <Languages className="w-3.5 h-3.5" />
              {lang === "en" ? "हिंदी" : "EN"}
            </button>

            <Link to="/sell">
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white hover:opacity-90 hover:-translate-y-0.5 active:scale-95 transition-all"
                style={{ background: "linear-gradient(135deg,#f97316,#ec4899)", boxShadow: "0 4px 12px rgba(249,115,22,0.4)" }}>
                <IndianRupee className="w-3.5 h-3.5" /> {t("sellPhone")}
              </button>
            </Link>

            <Link to="/book">
              <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white hover:opacity-90 hover:-translate-y-0.5 active:scale-95 transition-all"
                style={{ background: "linear-gradient(135deg,#0891b2,#0e7490)", boxShadow: "0 4px 12px rgba(8,145,178,0.5)" }}>
                <Wrench className="w-3.5 h-3.5" /> {t("getStarted")}
              </button>
            </Link>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold ${
                solid ? "border-gray-200 text-gray-600" : "border-white/20 text-white"
              }`}>
              <Languages className="w-3.5 h-3.5" />
              {lang === "en" ? "हिंदी" : "EN"}
            </button>
            <button className={`p-2 rounded-lg ${solid ? "text-gray-700" : "text-white"}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white/97 backdrop-blur-xl rounded-2xl border border-cyan-100 shadow-2xl mb-4 overflow-hidden">
            <nav className="p-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} to={link.href}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    location.pathname === link.href ? "bg-cyan-50 text-cyan-700" : "text-gray-700 hover:bg-gray-50"
                  }`}
                  onClick={() => setIsMenuOpen(false)}>
                  <span className="text-lg">{link.emoji}</span> {link.label}
                </Link>
              ))}
              <div className="flex gap-2 mt-2 px-1 pb-1">
                <Link to="/sell" onClick={() => setIsMenuOpen(false)} className="flex-1">
                  <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white"
                    style={{ background: "linear-gradient(135deg,#f97316,#ec4899)" }}>
                    <IndianRupee className="w-4 h-4" /> {t("sellPhone")}
                  </button>
                </Link>
                <Link to="/book" onClick={() => setIsMenuOpen(false)} className="flex-1">
                  <button className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white"
                    style={{ background: "linear-gradient(135deg,#0891b2,#0e7490)" }}>
                    <Wrench className="w-4 h-4" /> {t("getStarted")}
                  </button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
