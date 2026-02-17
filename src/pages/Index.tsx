import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, LogIn, LogOut, ArrowLeft, Zap } from "lucide-react";
import CheckInForm from "@/components/CheckInForm";
import CheckOutForm from "@/components/CheckOutForm";
import TransmissionOverlay from "@/components/TransmissionOverlay";
import { saveEntry } from "@/lib/storage";

type View = "landing" | "checkin" | "checkout";

const pageVariants = {
  initial: { opacity: 0, y: 30, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -20, scale: 0.98 },
};

const pageTransition = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
};

const Index = () => {
  const [view, setView] = useState<View>("landing");
  const [transmitting, setTransmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (payload: Record<string, unknown>) => {
    setTransmitting(true);
    try {
      saveEntry(payload);
      setTransmitting(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setView("landing");
      }, 4000);
    } catch {
      setTransmitting(false);
      alert("Failed to save. Please try again.");
    }
  };

  return (
    <div className="bg-deep-space relative overflow-hidden">
      <TransmissionOverlay visible={transmitting} />

      {/* Success overlay */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center transmission-overlay"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="glass-panel rounded-3xl p-10 mx-6 max-w-sm text-center space-y-5 animate-pulse-glow"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 400 }}
              >
                <CheckCircle2 className="w-16 h-16 text-success mx-auto" />
              </motion.div>
              <h2 className="text-xl font-semibold text-foreground">
                Transmission Complete
              </h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Curiosity Weekends welcomes you.
                <br />
                Unlearn and relearn with us...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 max-w-lg mx-auto px-5 safe-top safe-bottom safe-x min-h-dvh flex flex-col">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center pt-8 pb-4 flex-shrink-0"
        >
          {view !== "landing" && (
            <motion.button
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setView("landing")}
              className="absolute left-5 top-8 safe-top flex items-center gap-1.5 text-sm text-muted-foreground active:text-foreground transition-colors p-2 -ml-2 rounded-xl"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
          )}
          <div className="flex items-center justify-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-primary" />
            <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-primary/80">
              Curiosity Weekends
            </p>
          </div>
          <h1 className="text-2xl font-bold text-foreground glow-text">
            Daily Report
          </h1>
        </motion.header>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center pb-8">
          <AnimatePresence mode="wait">
            {view === "landing" && (
              <motion.div
                key="landing"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={pageTransition}
                className="space-y-4"
              >
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setView("checkin")}
                  className="glass-panel-interactive rounded-2xl p-6 w-full flex items-center gap-5 text-left"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <LogIn className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-base font-semibold text-foreground">
                      Check-In
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Start your session &amp; log arrival
                    </p>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-muted-foreground rotate-180 flex-shrink-0" />
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setView("checkout")}
                  className="glass-panel-interactive rounded-2xl p-6 w-full flex items-center gap-5 text-left"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <LogOut className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-base font-semibold text-foreground">
                      Check-Out
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      End your session &amp; submit report
                    </p>
                  </div>
                  <ArrowLeft className="w-4 h-4 text-muted-foreground rotate-180 flex-shrink-0" />
                </motion.button>

                <p className="text-center text-[10px] text-muted-foreground/50 font-mono pt-4">
                  v1.0 — Astra Glass
                </p>
              </motion.div>
            )}

            {view === "checkin" && (
              <motion.div
                key="checkin"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={pageTransition}
              >
                <CheckInForm onSubmit={handleSubmit} />
              </motion.div>
            )}

            {view === "checkout" && (
              <motion.div
                key="checkout"
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={pageTransition}
              >
                <CheckOutForm onSubmit={handleSubmit} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Index;
