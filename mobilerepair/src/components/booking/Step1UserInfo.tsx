import { motion } from "framer-motion";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useBookingStore } from "@/store/bookingStore";
import { ArrowRight, User, Mail, Phone, MapPin, MessageCircle, AlertCircle, XCircle } from "lucide-react";
import { useLangStore } from "@/store/langStore";

const schema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address with @"),
  phone: z.string().regex(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"),
  address: z.string().min(5, "Please enter your address"),
  preferredContact: z.enum(["whatsapp", "telegram", "email", "sms"]),
});

type FormData = z.infer<typeof schema>;

const contactOptions = [
  { value: "whatsapp", label: "WhatsApp", icon: "💬" },
  { value: "telegram", label: "Telegram", icon: "✈️" },
  { value: "email",    label: "Email",    icon: "📧" },
  { value: "sms",      label: "SMS",      icon: "📱" },
];

const Step1UserInfo = () => {
  const { userInfo, setUserInfo, setStep } = useBookingStore();
  const { t, lang } = useLangStore();
  const [errorPopup, setErrorPopup] = useState<{ show: boolean; messages: string[] }>({ show: false, messages: [] });

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: userInfo,
  });

  const preferredContact = watch("preferredContact");

  const onSubmit = (data: FormData) => {
    setUserInfo(data);
    setStep(2);
  };

  const onError = (errs: typeof errors) => {
    const messages: string[] = [];
    if (errs.fullName) messages.push(lang === "hi" ? "❌ नाम कम से कम 2 अक्षर का होना चाहिए" : "❌ Name must be at least 2 characters");
    if (errs.email)    messages.push(lang === "hi" ? "❌ कृपया सही ईमेल दर्ज करें — @ होना जरूरी है (जैसे: name@gmail.com)" : "❌ Please enter a valid email — @ is required (e.g. name@gmail.com)");
    if (errs.phone)    messages.push(lang === "hi" ? "❌ फोन नंबर सिर्फ 10 अंकों का होना चाहिए" : "❌ Phone number must be exactly 10 digits");
    if (errs.address)  messages.push(lang === "hi" ? "❌ कृपया अपना पता दर्ज करें" : "❌ Please enter your address");
    if (messages.length > 0) setErrorPopup({ show: true, messages });
  };

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-2">{t("letsGetStarted")}</h2>
        <p className="text-muted-foreground">{t("tellUsHow")}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit, onError)} className="space-y-6">
        <div className="space-y-4">
          <div>
            <Label htmlFor="fullName" className="flex items-center gap-2 mb-2">
              <User className="w-4 h-4 text-primary" /> {t("fullName")}
            </Label>
            <Input id="fullName" placeholder="John Doe" {...register("fullName")}
              className={errors.fullName ? "border-destructive" : ""} />
            {errors.fullName && <p className="text-sm text-destructive mt-1">{errors.fullName.message}</p>}
          </div>

          <div>
            <Label htmlFor="email" className="flex items-center gap-2 mb-2">
              <Mail className="w-4 h-4 text-primary" /> {t("emailAddress")}
            </Label>
            <Input id="email" type="text" placeholder="john@example.com" {...register("email")}
              className={errors.email ? "border-destructive" : ""} />
            {errors.email && <p className="text-sm text-destructive mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
              <Phone className="w-4 h-4 text-primary" /> {t("phoneNumber")}
            </Label>
            <Input id="phone" type="tel" placeholder="9876543210" {...register("phone")}
              className={errors.phone ? "border-destructive" : ""} />
            {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>}
          </div>

          <div>
            <Label htmlFor="address" className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-primary" /> {t("address")}
            </Label>
            <Input id="address" placeholder="123 Main St, City, State" {...register("address")}
              className={errors.address ? "border-destructive" : ""} />
            {errors.address && <p className="text-sm text-destructive mt-1">{errors.address.message}</p>}
          </div>

          <div>
            <Label className="flex items-center gap-2 mb-3">
              <MessageCircle className="w-4 h-4 text-primary" /> {t("preferredContact")}
            </Label>
            <RadioGroup value={preferredContact}
              onValueChange={(value) => setValue("preferredContact", value as FormData["preferredContact"])}
              className="grid grid-cols-2 gap-3">
              {contactOptions.map((option) => (
                <div key={option.value}>
                  <RadioGroupItem value={option.value} id={option.value} className="peer sr-only" />
                  <Label htmlFor={option.value}
                    className="flex items-center gap-2 p-4 rounded-xl border-2 cursor-pointer transition-all peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/5 hover:border-primary/50">
                    <span className="text-xl">{option.icon}</span>
                    <span className="font-medium">{option.label}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        </div>

        <Button type="submit" size="lg" className="w-full gradient-primary shadow-glow">
          {t("continueBtn")} <ArrowRight className="ml-2 w-5 h-5" />
        </Button>
      </form>

      {/* Validation Error Popup */}
      <Dialog open={errorPopup.show} onOpenChange={(o) => setErrorPopup({ show: o, messages: [] })}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-500">
              <AlertCircle className="w-5 h-5" />
              {lang === "hi" ? "कृपया इन गलतियों को सुधारें" : "Please Fix These Errors"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-2 py-2">
            {errorPopup.messages.map((msg, i) => (
              <div key={i} className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-xl p-3">
                <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                <p className="text-sm text-red-700">{msg}</p>
              </div>
            ))}
          </div>
          <Button onClick={() => setErrorPopup({ show: false, messages: [] })}
            className="w-full" style={{ background: "linear-gradient(135deg,#ef4444,#dc2626)" }}>
            {lang === "hi" ? "ठीक है, सुधारता हूँ" : "OK, Let Me Fix It"}
          </Button>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
};

export default Step1UserInfo;
