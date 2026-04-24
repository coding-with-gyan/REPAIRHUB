import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { useSellStore, type SellListing, validateIMEI, checkIMEIBlacklist } from "@/store/sellStore";
import { useLangStore } from "@/store/langStore";
import { verifyIMEI } from "@/lib/imeiService";
import { CheckCircle, Smartphone, IndianRupee, ShieldCheck, Truck, Clock, Upload, X, ImagePlus, AlertCircle, Search, Loader2 } from "lucide-react";

const brands = ["Apple", "Samsung", "Google", "OnePlus", "Xiaomi", "Realme", "Vivo", "Oppo", "Other"];
const storageOptions = ["16GB", "32GB", "64GB", "128GB", "256GB", "512GB", "1TB"];

const SellPage = () => {
  const navigate = useNavigate();
  const { addListing } = useSellStore();
  const { t, lang } = useLangStore();
  const [submitted, setSubmitted] = useState(false);
  const [listingId, setListingId] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [imeiChecking, setImeiChecking] = useState(false);
  const [imeiVerified, setImeiVerified] = useState(false);
  const [fileTypeError, setFileTypeError] = useState(false);
  const [validationPopup, setValidationPopup] = useState<{ show: boolean; messages: string[] }>({ show: false, messages: [] });
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    sellerName: "", sellerEmail: "", sellerPhone: "",
    brand: "", model: "", storage: "", imei: "",
    condition: "" as SellListing["condition"] | "",
    askingPrice: "", description: "",
  });

  const setField = (key: string, val: string) => {
    setForm((f) => ({ ...f, [key]: val }));
    setErrors((e) => ({ ...e, [key]: "" }));
    if (key === "imei") setImeiVerified(false);
  };

  const handleImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];
    const invalidFiles = files.filter((f) => !allowedTypes.includes(f.type));
    if (invalidFiles.length > 0) {
      setFileTypeError(true);
      e.target.value = "";
      return;
    }
    files.slice(0, 5 - images.length).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => setImages((prev) => [...prev, ev.target?.result as string]);
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (i: number) => setImages((prev) => prev.filter((_, idx) => idx !== i));

  const validate = () => {
    const newErrors: Record<string, string> = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    if (!form.sellerName) newErrors.sellerName = lang === "hi" ? "नाम आवश्यक है" : "Name is required";
    if (!emailRegex.test(form.sellerEmail)) newErrors.sellerEmail = lang === "hi" ? "कृपया सही ईमेल दर्ज करें (@ होना चाहिए)" : "Please enter a valid email with @";
    if (!phoneRegex.test(form.sellerPhone.replace(/\s/g, ""))) newErrors.sellerPhone = lang === "hi" ? "कृपया सही 10 अंकों का फोन नंबर दर्ज करें" : "Please enter a valid 10-digit phone number";
    // IMEI must be verified before submit
    if (!imeiVerified) {
      newErrors.imei = lang === "hi" ? "IMEI सत्यापित करें (वेरिफाई बटन दबाएं)" : "Please verify IMEI first (click Verify button)";
    }
    if (!form.brand) newErrors.brand = lang === "hi" ? "ब्रांड चुनें" : "Select brand";
    if (!form.model) newErrors.model = lang === "hi" ? "मॉडल दर्ज करें" : "Enter model";
    if (!form.storage) newErrors.storage = lang === "hi" ? "स्टोरेज चुनें" : "Select storage";
    if (!form.condition) newErrors.condition = lang === "hi" ? "स्थिति चुनें" : "Select condition";
    if (!form.askingPrice) newErrors.askingPrice = lang === "hi" ? "कीमत दर्ज करें" : "Enter asking price";
    if (!form.description) newErrors.description = lang === "hi" ? "विवरण दर्ज करें" : "Enter description";
    if (images.length < 5) newErrors.images = lang === "hi" ? "कम से कम 5 फोटो अपलोड करना अनिवार्य है" : "Minimum 5 photos are required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      const messages = Object.values(newErrors).map((e) => `❌ ${e}`);
      setValidationPopup({ show: true, messages });
    }
    return Object.keys(newErrors).length === 0;
  };

  const handleVerifyIMEI = async () => {
    if (form.imei.length !== 15) return;
    setImeiChecking(true);
    setErrors((e) => ({ ...e, imei: "" }));
    const result = await verifyIMEI(form.imei);
    setImeiChecking(false);
    if (!result.valid) {
      setErrors((e) => ({ ...e, imei: lang === "hi" ? "⚠️ नकली या अमान्य IMEI नंबर" : "⚠️ Fake or invalid IMEI number" }));
    } else if (result.blacklisted) {
      setErrors((e) => ({ ...e, imei: lang === "hi" ? "⚠️ यह फोन चोरी/धोखाधड़ी की सूची में है" : "⚠️ This phone is reported stolen/fraud" }));
    } else {
      setImeiVerified(true);
    }
  };

  const handleSubmit = () => {
    if (!validate()) return;
    setShowConfirm(true);
  };

  const handleConfirm = async () => {
    setSubmitting(true);
    try {
      const id = await addListing({
        sellerName: form.sellerName,
        sellerEmail: form.sellerEmail,
        sellerPhone: form.sellerPhone,
        brand: form.brand,
        model: form.model,
        storage: form.storage,
        imei: form.imei,
        condition: form.condition as SellListing["condition"],
        askingPrice: parseFloat(form.askingPrice),
        description: form.description,
        status: "pending",
        adminOffer: 0,
        createdAt: new Date().toISOString().split("T")[0],
        images,
      });
      setListingId(id);
      setShowConfirm(false);
      setSubmitted(true);
    } catch (err) {
      console.error("Submit error:", err);
      setShowConfirm(false);
      alert(lang === "hi" ? "नेटवर्क समस्या है। कृपया इंटरनेट जांचें और पुनः प्रयास करें।" : "Network error. Please check your internet and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const conditionOptions = [
    { value: "excellent", label: lang === "hi" ? "उत्कृष्ट – बिल्कुल नया जैसा" : "Excellent – Like new, no scratches" },
    { value: "good",      label: lang === "hi" ? "अच्छा – छोटी खरोंच, पूरी तरह काम करता है" : "Good – Minor scratches, fully working" },
    { value: "fair",      label: lang === "hi" ? "ठीक – दिखने में घिसा, सब काम करता है" : "Fair – Visible wear, all functions work" },
    { value: "poor",      label: lang === "hi" ? "खराब – ज्यादा घिसा या छोटी समस्या" : "Poor – Heavy wear or minor issues" },
  ];

  const conditionPriceHint: Record<string, string> = {
    excellent: lang === "hi" ? "आपको सबसे अच्छी कीमत मिलेगी!" : "You'll get the best price!",
    good:      lang === "hi" ? "अच्छी स्थिति में उचित कीमत मिलती है।" : "Good condition fetches a fair price.",
    fair:      lang === "hi" ? "हम ठीक स्थिति के फोन भी खरीदते हैं।" : "We still buy fair-condition phones.",
    poor:      lang === "hi" ? "हम जांच कर उचित ऑफर देंगे।" : "We'll assess and make a reasonable offer.",
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 pb-16 flex items-center justify-center px-4">
          <div className="max-w-md w-full text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold mb-2">{t("requestSubmitted")}</h1>
              <p className="text-muted-foreground">{t("reviewGetBack")}</p>
            </div>
            <div className="bg-muted/50 rounded-xl p-4 text-left">
              <p className="text-xs text-muted-foreground">{t("listingId")}</p>
              <p className="font-mono font-semibold text-primary">{listingId}</p>
            </div>
            {images.length > 0 && (
              <div className="flex gap-2 justify-center flex-wrap">
                {images.map((img, i) => <img key={i} src={img} className="w-16 h-16 rounded-xl object-cover border" />)}
              </div>
            )}
            <div className="flex flex-col gap-3">
              <Button onClick={() => navigate("/track-sell")} className="gradient-primary w-full">
                <Search className="w-4 h-4 mr-2" /> {t("trackMyRequest")}
              </Button>
              <Button onClick={() => navigate("/")} variant="outline" className="w-full">{t("backToHome")}</Button>
              <Button onClick={() => { setSubmitted(false); setImages([]); setForm({ sellerName: "", sellerEmail: "", sellerPhone: "", brand: "", model: "", storage: "", imei: "", condition: "", askingPrice: "", description: "" }); }}>
                {t("sellAnotherDevice")}
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-4">{t("sellOldPhone")}</span>
            <h1 className="text-3xl md:text-4xl font-bold mb-3">
              {t("turnIntoCash")} <span className="text-orange-500">{t("cashWord")}</span> {t("turnIntoCashSub")}
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">{t("sellPageDesc")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
            {[
              { icon: IndianRupee, title: t("bestPrice"),    desc: t("bestPriceDesc") },
              { icon: ShieldCheck, title: t("safeSecure"),   desc: t("safeSecureDesc") },
              { icon: Clock,       title: t("quickProcess"), desc: t("quickProcessDesc") },
            ].map((item) => (
              <div key={item.title} className="bg-card border border-border rounded-xl p-4 flex gap-3 items-start">
                <div className="w-9 h-9 rounded-lg bg-orange-100 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 md:p-8 space-y-6">

              {/* Seller Info */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">{t("yourInfo")}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>{t("fullNameLabel")}</Label>
                    <Input placeholder={lang === "hi" ? "राहुल शर्मा" : "Rahul Sharma"} value={form.sellerName} onChange={(e) => setField("sellerName", e.target.value)} className={errors.sellerName ? "border-red-500" : ""} />
                    {errors.sellerName && <p className="text-xs text-red-500">{errors.sellerName}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label>{t("phoneLabel")}</Label>
                    <Input placeholder="9876543210" value={form.sellerPhone} onChange={(e) => setField("sellerPhone", e.target.value)} className={errors.sellerPhone ? "border-red-500" : ""} />
                    {errors.sellerPhone && <p className="text-xs text-red-500">{errors.sellerPhone}</p>}
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <Label>{t("emailLabel")}</Label>
                    <Input type="text" placeholder="you@example.com" value={form.sellerEmail} onChange={(e) => setField("sellerEmail", e.target.value)} className={errors.sellerEmail ? "border-red-500" : ""} />
                    {errors.sellerEmail && <p className="text-xs text-red-500">{errors.sellerEmail}</p>}
                  </div>
                  <div className="space-y-1.5 md:col-span-2">
                    <Label>
                      {lang === "hi" ? "IMEI नंबर" : "IMEI Number"}
                      <span className="text-xs text-muted-foreground ml-2 font-normal">{lang === "hi" ? "(फोन में *#06# डायल करें)" : "(Dial *#06# on your phone)"}</span>
                    </Label>
                    <Input
                      placeholder={lang === "hi" ? "15 अंकों का IMEI नंबर" : "15-digit IMEI number"}
                      maxLength={15}
                      value={form.imei}
                      onChange={(e) => setField("imei", e.target.value.replace(/\D/g, ""))}
                      className={errors.imei ? "border-red-500" : imeiVerified ? "border-green-500" : ""}
                    />
                    <div className="flex items-center gap-2 mt-1">
                      <Button type="button" size="sm" variant="outline"
                        onClick={handleVerifyIMEI}
                        disabled={form.imei.length !== 15 || imeiChecking}
                        className="text-xs h-7">
                        {imeiChecking
                          ? <><Loader2 className="w-3 h-3 mr-1 animate-spin" />{lang === "hi" ? "जांच हो रही है..." : "Checking..."}</>
                          : lang === "hi" ? "IMEI सत्यापित करें" : "Verify IMEI"
                        }
                      </Button>
                      {imeiVerified && <span className="text-xs text-green-600 font-semibold">✅ {lang === "hi" ? "IMEI सत्यापित" : "IMEI Verified"}</span>}
                    </div>
                    {errors.imei
                      ? <p className="text-xs text-red-500 font-semibold">{errors.imei}</p>
                      : <p className="text-xs text-muted-foreground">{form.imei.length}/15 {lang === "hi" ? "अंक" : "digits"} &bull; {lang === "hi" ? "*#06# डायल करके पाएं" : "Dial *#06# to find it"}</p>
                    }
                  </div>
                </div>
              </div>

              {/* Device Info */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">{t("deviceDetails")}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>{t("brandLabel")}</Label>
                    <Select value={form.brand} onValueChange={(v) => setField("brand", v)}>
                      <SelectTrigger className={errors.brand ? "border-red-500" : ""}><SelectValue placeholder={lang === "hi" ? "ब्रांड चुनें" : "Select brand"} /></SelectTrigger>
                      <SelectContent>{brands.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
                    </Select>
                    {errors.brand && <p className="text-xs text-red-500">{errors.brand}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label>{t("modelLabel")}</Label>
                    <Input placeholder={lang === "hi" ? "जैसे iPhone 13" : "e.g. iPhone 13"} value={form.model} onChange={(e) => setField("model", e.target.value)} className={errors.model ? "border-red-500" : ""} />
                    {errors.model && <p className="text-xs text-red-500">{errors.model}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label>{t("storageLabel")}</Label>
                    <Select value={form.storage} onValueChange={(v) => setField("storage", v)}>
                      <SelectTrigger className={errors.storage ? "border-red-500" : ""}><SelectValue placeholder={lang === "hi" ? "स्टोरेज चुनें" : "Select storage"} /></SelectTrigger>
                      <SelectContent>{storageOptions.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
                    </Select>
                    {errors.storage && <p className="text-xs text-red-500">{errors.storage}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label>{t("conditionLabel")}</Label>
                    <Select value={form.condition} onValueChange={(v) => setField("condition", v)}>
                      <SelectTrigger className={errors.condition ? "border-red-500" : ""}><SelectValue placeholder={lang === "hi" ? "स्थिति चुनें" : "Select condition"} /></SelectTrigger>
                      <SelectContent>{conditionOptions.map((c) => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}</SelectContent>
                    </Select>
                    {form.condition && <p className="text-xs text-orange-500 mt-1">{conditionPriceHint[form.condition]}</p>}
                    {errors.condition && <p className="text-xs text-red-500">{errors.condition}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label>{t("askingPriceLabel")}</Label>
                    <Input type="number" placeholder="15000" value={form.askingPrice} onChange={(e) => setField("askingPrice", e.target.value)} className={errors.askingPrice ? "border-red-500" : ""} />
                    {errors.askingPrice && <p className="text-xs text-red-500">{errors.askingPrice}</p>}
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>{t("deviceDescLabel")}</Label>
                <Textarea placeholder={lang === "hi" ? "स्थिति, बैटरी हेल्थ, एक्सेसरीज, बेचने का कारण..." : "Describe condition, battery health, accessories, reason for selling..."} rows={3} value={form.description} onChange={(e) => setField("description", e.target.value)} className={errors.description ? "border-red-500" : ""} />
                {errors.description && <p className="text-xs text-red-500">{errors.description}</p>}
              </div>

              {/* Image Upload */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {t("uploadPhotos")} <span className="text-red-500 font-bold">{lang === "hi" ? "(कम से कम 5 फोटो अनिवार्य)" : "(Minimum 5 photos required)"}</span>
                </p>
                <div onClick={() => fileRef.current?.click()} className="border-2 border-dashed border-orange-200 rounded-2xl p-6 text-center cursor-pointer hover:border-orange-400 hover:bg-orange-50 transition-all">
                  <ImagePlus className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-700">{t("clickUpload")}</p>
                  <p className="text-xs text-muted-foreground mt-1">{t("uploadHint")}</p>
                  <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={handleImages} />
                </div>

                {/* Photo count progress */}
                <div className="flex items-center justify-between mt-2">
                  <p className={`text-xs font-semibold ${images.length >= 5 ? "text-green-600" : "text-orange-500"}`}>
                    {images.length}/5 {lang === "hi" ? "फोटो अपलोड" : "photos uploaded"}
                    {images.length >= 5 ? " ✅" : ` — ${5 - images.length} ${lang === "hi" ? "और ज़रूरी" : "more required"}`}
                  </p>
                </div>
                {errors.images && <p className="text-xs text-red-500 font-semibold mt-1">{errors.images}</p>}
                {images.length > 0 && (
                  <div className="flex flex-wrap gap-3 mt-4">
                    {images.map((img, i) => (
                      <div key={i} className="relative group">
                        <img src={img} className="w-20 h-20 rounded-xl object-cover border-2 border-orange-200 shadow-sm" />
                        <button onClick={() => removeImage(i)} className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                    {images.length < 5 && (
                      <button onClick={() => fileRef.current?.click()} className="w-20 h-20 rounded-xl border-2 border-dashed border-orange-200 flex items-center justify-center hover:border-orange-400 hover:bg-orange-50 transition-all">
                        <Upload className="w-5 h-5 text-orange-400" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              <Button onClick={handleSubmit} size="lg" className="w-full text-white font-bold rounded-2xl hover:opacity-90 transition-all"
                style={{ background: "linear-gradient(135deg,#f97316,#ec4899)", boxShadow: "0 6px 20px rgba(249,115,22,0.4)" }}>
                <Smartphone className="w-4 h-4 mr-2" /> {t("submitSellRequest")}
              </Button>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-semibold mb-3 text-sm">{lang === "hi" ? "यह कैसे काम करता है" : "How it works"}</h3>
                <ol className="space-y-3">
                  {(lang === "hi"
                    ? ["विवरण और फोटो भरें", "टीम 24 घंटे में समीक्षा करेगी", "हम उचित कीमत का ऑफर देंगे", "स्वीकार करें और तुरंत पैसे पाएं"]
                    : ["Fill details & upload photos", "Team reviews within 24 hrs", "We send a fair price offer", "Accept & get paid instantly"]
                  ).map((step, i) => (
                    <li key={i} className="flex gap-3 text-sm">
                      <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                      <span className="text-muted-foreground">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-card border border-border rounded-2xl p-5">
                <h3 className="font-semibold mb-3 text-sm">{lang === "hi" ? "हम सभी ब्रांड खरीदते हैं" : "We buy all brands"}</h3>
                <div className="flex flex-wrap gap-2">
                  {brands.filter(b => b !== "Other").map((b) => (
                    <span key={b} className="text-xs bg-muted px-2.5 py-1 rounded-full text-muted-foreground">{b}</span>
                  ))}
                </div>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Truck className="w-4 h-4 text-orange-500" />
                  <p className="text-sm font-semibold text-orange-600">{lang === "hi" ? "मुफ्त पिकअप" : "Free Pickup"}</p>
                </div>
                <p className="text-xs text-muted-foreground">{lang === "hi" ? "ऑफर स्वीकार करने पर हम मुफ्त घर से पिकअप करते हैं।" : "Once you accept our offer, we arrange free doorstep pickup."}</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <Dialog open={showConfirm} onOpenChange={setShowConfirm}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-orange-500" /> {t("confirmSellRequest")}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3 text-sm">
            <p className="text-muted-foreground">{t("reviewBeforeSubmit")}</p>
            <div className="bg-muted/50 rounded-xl p-4 space-y-2">
              {[
                { label: t("nameLabel"),           value: form.sellerName },
                { label: t("phoneLabel"),           value: form.sellerPhone },
                { label: t("deviceLabel"),          value: `${form.brand} ${form.model} (${form.storage})` },
                { label: t("conditionLabelShort"),  value: form.condition },
                { label: t("askingLabel"),          value: `₹${parseFloat(form.askingPrice || "0").toLocaleString()}` },
              ].map((f) => (
                <div key={f.label} className="flex justify-between">
                  <span className="text-muted-foreground">{f.label}</span>
                  <span className="font-medium capitalize">{f.value}</span>
                </div>
              ))}
            </div>
            {images.length > 0 && <p className="text-xs text-muted-foreground">{images.length} {t("photosAttached")}</p>}
            <p className="text-xs text-orange-500 font-medium">{t("teamWillContact")}</p>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowConfirm(false)}>{t("goBackEdit")}</Button>
            <Button onClick={handleConfirm} disabled={submitting} className="text-white" style={{ background: "linear-gradient(135deg,#f97316,#ec4899)" }}>
              {submitting
                ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" />{lang === "hi" ? "सबमिट हो रहा है..." : "Submitting..."}</>
                : <><CheckCircle className="w-4 h-4 mr-2" />{t("yesSubmit")}</>
              }
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Validation Error Popup */}
      <Dialog open={validationPopup.show} onOpenChange={(o) => setValidationPopup({ show: o, messages: [] })}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-500">
              <AlertCircle className="w-5 h-5" />
              {lang === "hi" ? "कृपया इन गलतियों को सुधारें" : "Please Fix These Errors"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2 py-2 max-h-64 overflow-y-auto">
            {validationPopup.messages.map((msg, i) => (
              <div key={i} className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl p-3">
                <X className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{msg}</p>
              </div>
            ))}
          </div>
          <Button onClick={() => setValidationPopup({ show: false, messages: [] })}
            className="w-full" style={{ background: "linear-gradient(135deg,#ef4444,#dc2626)" }}>
            {lang === "hi" ? "ठीक है, सुधारता हूँ" : "OK, Let Me Fix It"}
          </Button>
        </DialogContent>
      </Dialog>

      {/* File Type Error Dialog */}
      <Dialog open={fileTypeError} onOpenChange={setFileTypeError}>
        <DialogContent className="max-w-sm text-center">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-center gap-2 text-red-500">
              <AlertCircle className="w-6 h-6" />
              {lang === "hi" ? "अमान्य फ़ाइल प्रकार" : "Invalid File Type"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto">
              <X className="w-8 h-8 text-red-500" />
            </div>
            <p className="text-sm text-muted-foreground">
              {lang === "hi"
                ? "PDF, Word, Excel जैसी फ़ाइलें समर्थित नहीं हैं। केवल फ़ोटो अपलोड करें।"
                : "Files like PDF, Word, Excel are not supported. Please upload photos only."
              }
            </p>
            <div className="bg-muted/50 rounded-xl p-3 text-xs text-muted-foreground">
              {lang === "hi" ? "समर्थित फ़ाइलें:" : "Supported formats:"} <span className="font-semibold text-foreground">JPG, PNG, WEBP</span>
            </div>
          </div>
          <Button onClick={() => setFileTypeError(false)} className="w-full" style={{ background: "linear-gradient(135deg,#f97316,#ec4899)" }}>
            {lang === "hi" ? "ठीक है, समझ गया" : "OK, Got it"}
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default SellPage;
