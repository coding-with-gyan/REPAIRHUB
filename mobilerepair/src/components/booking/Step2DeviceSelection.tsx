import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useBookingStore } from "@/store/bookingStore";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { useLangStore } from "@/store/langStore";

const brands = [
  { id: "Apple",   name: "Apple",   emoji: "🍎" },
  { id: "Samsung", name: "Samsung", emoji: "📱" },
  { id: "Google",  name: "Google",  emoji: "🔍" },
  { id: "OnePlus", name: "OnePlus", emoji: "➕" },
  { id: "Xiaomi",  name: "Xiaomi",  emoji: "📲" },
  { id: "Other",   name: "Other",   emoji: "📱" },
];

const modelsByBrand: Record<string, string[]> = {
  Apple:   ["iPhone 15 Pro Max", "iPhone 15 Pro", "iPhone 15", "iPhone 14 Pro", "iPhone 14", "iPhone 13", "iPhone 12", "iPhone SE", "Other"],
  Samsung: ["Galaxy S24 Ultra", "Galaxy S24", "Galaxy S23", "Galaxy Z Fold 5", "Galaxy Z Flip 5", "Galaxy A54", "Other"],
  Google:  ["Pixel 8 Pro", "Pixel 8", "Pixel 7a", "Pixel 7", "Pixel 6a", "Other"],
  OnePlus: ["OnePlus 12", "OnePlus 11", "OnePlus 10 Pro", "OnePlus Nord", "Other"],
  Xiaomi:  ["Xiaomi 14 Pro", "Xiaomi 13", "Redmi Note 13", "Poco F5", "Other"],
  Other:   ["Other"],
};

const Step2DeviceSelection = () => {
  const { deviceInfo, setDeviceInfo, setStep } = useBookingStore();
  const { t, lang } = useLangStore();
  const [selectedBrand, setSelectedBrand] = useState(deviceInfo.brand);
  const [selectedModel, setSelectedModel] = useState(deviceInfo.model);
  const [selectedCondition, setSelectedCondition] = useState(deviceInfo.condition);
  const [customModel, setCustomModel] = useState("");

  const conditions = [
    { id: "excellent", label: lang === "hi" ? "उत्कृष्ट" : "Excellent", description: lang === "hi" ? "केवल हल्का घिसाव" : "Minor wear only",   emoji: "✨" },
    { id: "good",      label: lang === "hi" ? "अच्छा"    : "Good",      description: lang === "hi" ? "कुछ खरोंचें"       : "Some scratches",    emoji: "👍" },
    { id: "fair",      label: lang === "hi" ? "ठीक"      : "Fair",      description: lang === "hi" ? "दिखने में नुकसान"  : "Visible damage",    emoji: "⚡" },
    { id: "poor",      label: lang === "hi" ? "खराब"     : "Poor",      description: lang === "hi" ? "ज्यादा नुकसान"     : "Heavy damage",      emoji: "💔" },
  ];

  const handleBrandSelect = (brand: string) => {
    setSelectedBrand(brand);
    setSelectedModel("");
    setCustomModel("");
  };

  const handleContinue = () => {
    const model = selectedModel === "Other" ? customModel : selectedModel;
    setDeviceInfo({ brand: selectedBrand, model, condition: selectedCondition });
    setStep(3);
  };

  const isValid = selectedBrand && selectedModel && selectedCondition &&
    (selectedModel !== "Other" || customModel.length > 0);

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">{t("selectDevice")}</h2>
        <p className="text-muted-foreground">{t("tellUsDevice")}</p>
      </div>

      <div className="space-y-8">

        {/* Brand */}
        <div>
          <Label className="text-lg font-semibold mb-4 block">{t("brand")}</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {brands.map((brand) => (
              <motion.button key={brand.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => handleBrandSelect(brand.id)}
                className={`relative p-4 rounded-xl border-2 text-left transition-all ${selectedBrand === brand.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                <span className="text-3xl block mb-2">{brand.emoji}</span>
                <span className="font-medium">{brand.name}</span>
                {selectedBrand === brand.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 rounded-full gradient-primary flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Model */}
        {selectedBrand && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Label className="text-lg font-semibold mb-4 block">{t("model")}</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {modelsByBrand[selectedBrand]?.map((model) => (
                <motion.button key={model} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedModel(model)}
                  className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${selectedModel === model ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                  {model === "Other" ? (lang === "hi" ? "अन्य" : "Other") : model}
                </motion.button>
              ))}
            </div>
            {selectedModel === "Other" && (
              <div className="mt-3">
                <Input
                  placeholder={lang === "hi" ? "अपना डिवाइस मॉडल दर्ज करें" : "Enter your device model"}
                  value={customModel}
                  onChange={(e) => setCustomModel(e.target.value)}
                />
              </div>
            )}
          </motion.div>
        )}

        {/* Condition */}
        {selectedModel && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Label className="text-lg font-semibold mb-4 block">{t("deviceCondition")}</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {conditions.map((condition) => (
                <motion.button key={condition.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedCondition(condition.id)}
                  className={`p-4 rounded-xl border-2 text-center transition-all ${selectedCondition === condition.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                  <span className="text-2xl block mb-1">{condition.emoji}</span>
                  <span className="font-medium block">{condition.label}</span>
                  <span className="text-xs text-muted-foreground">{condition.description}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <div className="flex gap-4 pt-4">
          <Button variant="outline" size="lg" onClick={() => setStep(1)} className="flex-1">
            <ArrowLeft className="mr-2 w-5 h-5" /> {t("back")}
          </Button>
          <Button size="lg" onClick={handleContinue} disabled={!isValid} className="flex-1 gradient-primary shadow-glow disabled:opacity-50">
            {t("continueBtn")} <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default Step2DeviceSelection;
