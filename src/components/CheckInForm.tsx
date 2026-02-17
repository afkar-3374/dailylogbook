import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Send, Check } from "lucide-react";

interface CheckInFormProps {
  onSubmit: (payload: Record<string, unknown>) => void;
}

const PROTOCOLS = [
  "Station Sanitized",
  "Surveillance Active",
  "Waste Management Ready",
  "Uplink Stable",
];

const stagger = {
  animate: { transition: { staggerChildren: 0.05 } },
};

const fadeUp = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const CheckInForm = ({ onSubmit }: CheckInFormProps) => {
  const [name, setName] = useState("");
  const [tableName, setTableName] = useState("");
  const [workDetails, setWorkDetails] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [checks, setChecks] = useState<Record<string, boolean>>(
    Object.fromEntries(PROTOCOLS.map((p) => [p, false]))
  );

  const toggleCheck = (key: string) =>
    setChecks((prev) => ({ ...prev, [key]: !prev[key] }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const protocolValues: Record<string, string> = {};
    PROTOCOLS.forEach((p) => {
      protocolValues[p] = checks[p] ? "Yes" : "No";
    });

    onSubmit({
      type: "checkin",
      name: name.trim(),
      tableName: tableName.trim(),
      workDetails: workDetails.trim(),
      date,
      time,
      ...protocolValues,
    });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      variants={stagger}
      initial="initial"
      animate="animate"
      className="glass-panel rounded-3xl p-5 md:p-7 space-y-5"
    >
      <motion.div variants={fadeUp} className="space-y-0.5">
        <h2 className="text-lg font-semibold text-foreground">Check-In</h2>
        <p className="text-[10px] text-muted-foreground font-mono tracking-[0.15em] uppercase">
          Session start protocol
        </p>
      </motion.div>

      <motion.div variants={fadeUp} className="space-y-3.5">
        <FieldGroup label="Name">
          <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" required className="bg-secondary/50 border-border h-12 rounded-xl text-foreground placeholder:text-muted-foreground/50" />
        </FieldGroup>
        <FieldGroup label="Table Name">
          <Input value={tableName} onChange={(e) => setTableName(e.target.value)} placeholder="Assigned table" required className="bg-secondary/50 border-border h-12 rounded-xl text-foreground placeholder:text-muted-foreground/50" />
        </FieldGroup>
        <FieldGroup label="Work Details">
          <Input value={workDetails} onChange={(e) => setWorkDetails(e.target.value)} placeholder="What will you work on?" required className="bg-secondary/50 border-border h-12 rounded-xl text-foreground placeholder:text-muted-foreground/50" />
        </FieldGroup>

        <div className="grid grid-cols-2 gap-3">
          <FieldGroup label="Date">
            <Input type="date" value={date} onChange={(e) => setDate(e.target.value)} required className="bg-secondary/50 border-border h-12 rounded-xl text-foreground" />
          </FieldGroup>
          <FieldGroup label="Time">
            <Input type="time" value={time} onChange={(e) => setTime(e.target.value)} required className="bg-secondary/50 border-border h-12 rounded-xl text-foreground" />
          </FieldGroup>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="space-y-2.5">
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary/70">
          Protocol
        </p>
        <div className="space-y-2">
          {PROTOCOLS.map((p) => (
            <motion.button
              key={p}
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => toggleCheck(p)}
              className={`flex items-center gap-3 w-full rounded-xl px-4 py-3.5 transition-all duration-200 ${
                checks[p]
                  ? "bg-primary/10 border border-primary/30"
                  : "glass-panel"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-md flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                  checks[p]
                    ? "bg-primary"
                    : "border border-muted-foreground/30"
                }`}
              >
                {checks[p] && <Check className="w-3 h-3 text-primary-foreground" />}
              </div>
              <span className="text-sm text-foreground">{p}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div variants={fadeUp}>
        <Button
          type="submit"
          className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 h-12 rounded-xl text-sm font-semibold active:scale-[0.98] transition-transform"
        >
          <Send className="w-4 h-4" />
          Transmit Check-In
        </Button>
      </motion.div>
    </motion.form>
  );
};

const FieldGroup = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="space-y-1.5">
    <Label className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
      {label}
    </Label>
    {children}
  </div>
);

export default CheckInForm;
