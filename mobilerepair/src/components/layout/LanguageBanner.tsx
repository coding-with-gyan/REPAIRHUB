import { motion, AnimatePresence } from "framer-motion";
import { X, Languages } from "lucide-react";
import { useLangStore } from "@/store/langStore";
import { Button } from "@/components/ui/button";

const LanguageBanner = () => {
  const { lang, bannerDismissed, setLang, dismissBanner, t } = useLangStore();

  return (
    <AnimatePresence>
      {!bannerDismissed && (
        <motion.div
          initial={{ opacity: 0, y: -60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -60 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed top-0 left-0 right-0 z-[100] bg-gradient-to-r from-primary to-blue-600 text-white px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg"
        >
          <div className="flex items-center gap-2 text-sm font-medium">
            <Languages className="w-4 h-4 shrink-0" />
            <span>{t("bannerText")}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="sm"
              onClick={() => { setLang(lang === "en" ? "hi" : "en"); dismissBanner(); }}
              className="bg-white text-primary hover:bg-white/90 h-7 px-3 text-xs font-semibold"
            >
              {t("switchHindi")}
            </Button>
            <button
              onClick={dismissBanner}
              className="p-1 rounded-full hover:bg-white/20 transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LanguageBanner;
