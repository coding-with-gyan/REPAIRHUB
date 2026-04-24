import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface BookingProgressProps {
  currentStep: number;
  totalSteps: number;
}

const steps = [
  { number: 1, label: "Your Info" },
  { number: 2, label: "Device" },
  { number: 3, label: "Problem" },
  { number: 4, label: "Schedule" },
  { number: 5, label: "Confirm" },
];

const BookingProgress = ({ currentStep }: BookingProgressProps) => {
  return (
    <div className="w-full py-8">
      <div className="flex items-center justify-between max-w-3xl mx-auto">
        {steps.map((step, index) => (
          <div key={step.number} className="flex items-center">
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: currentStep >= step.number ? 1 : 0.8 }}
                className={`
                  relative w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-semibold text-sm md:text-base
                  transition-colors duration-300
                  ${currentStep > step.number
                    ? "gradient-primary text-primary-foreground"
                    : currentStep === step.number
                    ? "gradient-primary text-primary-foreground shadow-glow"
                    : "bg-muted text-muted-foreground"
                  }
                `}
              >
                {currentStep > step.number ? (
                  <Check className="w-5 h-5" />
                ) : (
                  step.number
                )}
                {currentStep === step.number && (
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-primary"
                    initial={{ scale: 1 }}
                    animate={{ scale: 1.2, opacity: 0 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
              </motion.div>
              <span
                className={`mt-2 text-xs md:text-sm font-medium transition-colors ${
                  currentStep >= step.number
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 mx-2 md:mx-4">
                <div className="h-1 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full gradient-primary"
                    initial={{ width: "0%" }}
                    animate={{
                      width: currentStep > step.number ? "100%" : "0%",
                    }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingProgress;
