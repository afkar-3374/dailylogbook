import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

interface TransmissionOverlayProps {
  visible: boolean;
}

const TransmissionOverlay = ({ visible }: TransmissionOverlayProps) => {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center transmission-overlay"
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="glass-panel rounded-3xl p-10 mx-6 text-center space-y-6"
          >
            <div className="w-16 h-16 mx-auto relative">
              <div className="absolute inset-0 rounded-full border-2 border-primary/20" />
              <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary animate-spin-slow" />
              <Loader2 className="w-8 h-8 text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-spin" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-foreground mb-1">
                Transmitting
              </h2>
              <p className="text-[10px] font-mono text-muted-foreground tracking-wider">
                Sending to mission control...
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TransmissionOverlay;
