import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useBookingStore } from "@/store/bookingStore";
import { ArrowRight, ArrowLeft, Check, Smartphone, Battery, Camera, Droplets, Cpu, HelpCircle } from "lucide-react";
import { useLangStore } from "@/store/langStore";

const getProblems = (lang: string) => [
  {
    id: "Screen Damage",
    label: lang === "hi" ? "स्क्रीन खराब" : "Screen Damage",
    icon: Smartphone,
    description: lang === "hi" ? "टूटी, बंद या डिस्प्ले समस्या" : "Cracked, unresponsive, or display issues",
    examples: lang === "hi" ? ["टूटा शीशा", "टच काम नहीं", "डेड पिक्सल", "काली स्क्रीन"] : ["Cracked glass", "Touch not working", "Dead pixels", "Black screen"],
    color: "text-accent", bg: "bg-accent/10",
  },
  {
    id: "Battery Issues",
    label: lang === "hi" ? "बैटरी समस्या" : "Battery Issues",
    icon: Battery,
    description: lang === "hi" ? "चार्जिंग या पावर समस्या" : "Charging or power problems",
    examples: lang === "hi" ? ["जल्दी खत्म", "चार्ज नहीं", "फूली बैटरी", "गर्म होना"] : ["Drains fast", "Won't charge", "Swollen battery", "Overheating"],
    color: "text-success", bg: "bg-success/10",
  },
  {
    id: "Camera Problems",
    label: lang === "hi" ? "कैमरा समस्या" : "Camera Problems",
    icon: Camera,
    description: lang === "hi" ? "फोटो या वीडियो की समस्या" : "Photo or video capture issues",
    examples: lang === "hi" ? ["धुंधली फोटो", "काला कैमरा", "फोकस खराब", "फ्लैश नहीं"] : ["Blurry photos", "Black camera", "Autofocus broken", "Flash not working"],
    color: "text-primary", bg: "bg-primary/10",
  },
  {
    id: "Water Damage",
    label: lang === "hi" ? "पानी से नुकसान" : "Water Damage",
    icon: Droplets,
    description: lang === "hi" ? "पानी से हुई क्षति" : "Liquid exposure damage",
    examples: lang === "hi" ? ["पानी में गिरा", "नमी", "स्पीकर बंद", "धुंधली स्क्रीन"] : ["Phone dropped in water", "Moisture detected", "Speakers muffled", "Screen foggy"],
    color: "text-secondary", bg: "bg-secondary/10",
  },
  {
    id: "Software Issues",
    label: lang === "hi" ? "सॉफ्टवेयर समस्या" : "Software Issues",
    icon: Cpu,
    description: lang === "hi" ? "परफॉर्मेंस या सिस्टम समस्या" : "Performance or system problems",
    examples: lang === "hi" ? ["क्रैश होना", "धीमा फोन", "ऐप काम नहीं", "लोगो पर अटका"] : ["Crashes", "Slow performance", "Apps not working", "Stuck on logo"],
    color: "text-warning", bg: "bg-warning/10",
  },
  {
    id: "Other",
    label: lang === "hi" ? "अन्य समस्या" : "Other Issue",
    icon: HelpCircle,
    description: lang === "hi" ? "ऊपर नहीं दी गई समस्या" : "Different problem not listed",
    examples: lang === "hi" ? ["स्पीकर", "माइक्रोफोन", "बटन", "पोर्ट"] : ["Speaker", "Microphone", "Buttons", "Ports"],
    color: "text-muted-foreground", bg: "bg-muted",
  },
];

const getSeverityLevels = (lang: string) => [
  { id: "minor",    label: lang === "hi" ? "मामूली"   : "Minor",    description: lang === "hi" ? "फोन चलता है, छोटी समस्या" : "Device works, minor inconvenience", emoji: "🟢" },
  { id: "moderate", label: lang === "hi" ? "मध्यम"    : "Moderate", description: lang === "hi" ? "फोन सीमित काम करता है"    : "Device works but limited",          emoji: "🟡" },
  { id: "severe",   label: lang === "hi" ? "गंभीर"    : "Severe",   description: lang === "hi" ? "फोन मुश्किल से चलता है"   : "Device barely usable",              emoji: "🟠" },
  { id: "critical", label: lang === "hi" ? "अत्यंत गंभीर" : "Critical", description: lang === "hi" ? "फोन बिल्कुल काम नहीं करता" : "Device not working",             emoji: "🔴" },
];

const Step3ProblemDiagnosis = () => {
  const { problemInfo, setProblemInfo, setStep, calculateEstimate } = useBookingStore();
  const { t, lang } = useLangStore();
  const [selectedProblem, setSelectedProblem] = useState(problemInfo.type);
  const [description, setDescription] = useState(problemInfo.description);
  const [severity, setSeverity] = useState(problemInfo.severity);

  const problems = getProblems(lang);
  const severityLevels = getSeverityLevels(lang);

  const handleContinue = () => {
    setProblemInfo({ type: selectedProblem, description, severity });
    calculateEstimate();
    setStep(4);
  };

  const isValid = selectedProblem && description.length >= 10 && severity;
  const selectedProblemData = problems.find(p => p.id === selectedProblem);

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">{t("whatsTheProblem")}</h2>
        <p className="text-muted-foreground">{t("helpUsDiagnose")}</p>
      </div>

      <div className="space-y-8">
        <div>
          <Label className="text-lg font-semibold mb-4 block">{t("issueType")}</Label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {problems.map((problem) => (
              <motion.button key={problem.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedProblem(problem.id)}
                className={`relative p-4 rounded-xl border-2 text-left transition-all ${selectedProblem === problem.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                <div className="flex items-start gap-3">
                  <div className={`w-12 h-12 rounded-lg ${problem.bg} flex items-center justify-center`}>
                    <problem.icon className={`w-6 h-6 ${problem.color}`} />
                  </div>
                  <div className="flex-1">
                    <span className="font-semibold block mb-1">{problem.label}</span>
                    <span className="text-sm text-muted-foreground">{problem.description}</span>
                  </div>
                </div>
                {selectedProblem === problem.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 rounded-full gradient-primary flex items-center justify-center">
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {selectedProblemData && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-muted/50 rounded-xl p-4">
            <p className="text-sm font-medium mb-2">{lang === "hi" ? "इस श्रेणी की सामान्य समस्याएं:" : "Common issues for this category:"}</p>
            <div className="flex flex-wrap gap-2">
              {selectedProblemData.examples.map((example) => (
                <span key={example} onClick={() => setDescription((prev) => prev ? `${prev}, ${example}` : example)}
                  className="px-3 py-1 rounded-full bg-card border border-border text-sm cursor-pointer hover:border-primary/50 transition-colors">
                  {example}
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {selectedProblem && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Label className="text-lg font-semibold mb-3 block">{t("describeProblem")}</Label>
            <Textarea
              placeholder={lang === "hi" ? "समस्या विस्तार से बताएं..." : "Please describe the issue in detail..."}
              value={description} onChange={(e) => setDescription(e.target.value)} className="min-h-[120px] resize-none" />
            <p className="text-sm text-muted-foreground mt-2">
              {lang === "hi" ? `${description.length}/10 अक्षर न्यूनतम` : `${description.length}/10 characters minimum`}
            </p>
          </motion.div>
        )}

        {description.length >= 10 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Label className="text-lg font-semibold mb-4 block">{t("severityLevel")}</Label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {severityLevels.map((level) => (
                <motion.button key={level.id} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setSeverity(level.id)}
                  className={`p-4 rounded-xl border-2 text-center transition-all ${severity === level.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"}`}>
                  <span className="text-2xl block mb-1">{level.emoji}</span>
                  <span className="font-medium block">{level.label}</span>
                  <span className="text-xs text-muted-foreground">{level.description}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        <div className="flex gap-4 pt-4">
          <Button variant="outline" size="lg" onClick={() => setStep(2)} className="flex-1">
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

export default Step3ProblemDiagnosis;
