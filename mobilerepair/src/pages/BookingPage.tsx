import { motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BookingProgress from "@/components/booking/BookingProgress";
import Step1UserInfo from "@/components/booking/Step1UserInfo";
import Step2DeviceSelection from "@/components/booking/Step2DeviceSelection";
import Step3ProblemDiagnosis from "@/components/booking/Step3ProblemDiagnosis";
import Step4ScheduleSummary from "@/components/booking/Step4ScheduleSummary";
import Step5Confirmation from "@/components/booking/Step5Confirmation";
import { useBookingStore } from "@/store/bookingStore";

const BookingPage = () => {
  const { currentStep } = useBookingStore();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1UserInfo />;
      case 2:
        return <Step2DeviceSelection />;
      case 3:
        return <Step3ProblemDiagnosis />;
      case 4:
        return <Step4ScheduleSummary />;
      case 5:
        return <Step5Confirmation />;
      default:
        return <Step1UserInfo />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-4"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-gradient mb-2">
              Book Your Repair
            </h1>
            <p className="text-muted-foreground">
              Complete the form below to schedule your device repair
            </p>
          </motion.div>

          <BookingProgress currentStep={currentStep} totalSteps={5} />

          <div className="max-w-4xl mx-auto py-8">
            {renderStep()}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookingPage;
