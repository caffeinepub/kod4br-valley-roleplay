import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, FileText, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitApplication } from "../hooks/useQueries";

const positions = [
  "Police Officer - LSPD",
  "Sheriff Deputy - BCSO",
  "Firefighter - LSFD",
  "EMT / Paramedic - EMS",
  "City Council Member",
  "Mayor's Office Staff",
  "Civilian Business Owner",
  "Criminal Organization Member",
  "Server Moderator",
];

export default function Applications() {
  const [form, setForm] = useState({
    name: "",
    discordUsername: "",
    age: "",
    positionApplied: "",
    reason: "",
    experience: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const { mutateAsync, isPending } = useSubmitApplication();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.positionApplied) {
      toast.error("Please select a position.");
      return;
    }
    try {
      await mutateAsync({
        ...form,
        age: Number.parseInt(form.age, 10),
      });
      setSubmitted(true);
      toast.success("Application submitted successfully!");
    } catch {
      toast.error("Failed to submit application. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div
        className="max-w-xl mx-auto px-4 py-32 text-center"
        data-ocid="apply.success_state"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="w-20 h-20 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
        </motion.div>
        <h2 className="font-display text-3xl font-800 mb-3">
          Application Submitted!
        </h2>
        <p className="text-muted-foreground mb-6">
          Thank you, <strong>{form.name}</strong>! We'll review your application
          and reach out via Discord within 48 hours.
        </p>
        <Button
          onClick={() => setSubmitted(false)}
          variant="outline"
          data-ocid="apply.secondary_button"
        >
          Submit Another
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-primary text-xs font-600 uppercase tracking-wider mb-6">
          <FileText className="w-3.5 h-3.5" />
          Applications Open
        </div>
        <h1 className="font-display text-5xl font-800 mb-4">
          Join the <span className="text-gradient-gold">Valley</span>
        </h1>
        <p className="text-muted-foreground text-lg">
          Fill out the form below to apply for a position in Kod4Br Valley
          Roleplay. Our staff team reviews all applications within 48 hours.
        </p>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit}
        className="space-y-6 bg-card border border-border/50 rounded-2xl p-8"
        data-ocid="apply.panel"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-600 text-sm">
              Full Name *
            </Label>
            <Input
              id="name"
              required
              placeholder="John Doe"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              data-ocid="apply.input"
              className="bg-secondary/50 border-border/60"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="discord" className="font-600 text-sm">
              Discord Username *
            </Label>
            <Input
              id="discord"
              required
              placeholder="username#0000"
              value={form.discordUsername}
              onChange={(e) =>
                setForm((p) => ({ ...p, discordUsername: e.target.value }))
              }
              data-ocid="apply.input"
              className="bg-secondary/50 border-border/60"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="age" className="font-600 text-sm">
              Age *
            </Label>
            <Input
              id="age"
              type="number"
              required
              min={13}
              max={99}
              placeholder="18"
              value={form.age}
              onChange={(e) => setForm((p) => ({ ...p, age: e.target.value }))}
              data-ocid="apply.input"
              className="bg-secondary/50 border-border/60"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="position" className="font-600 text-sm">
              Position Applied For *
            </Label>
            <Select
              value={form.positionApplied}
              onValueChange={(v) =>
                setForm((p) => ({ ...p, positionApplied: v }))
              }
            >
              <SelectTrigger
                id="position"
                data-ocid="apply.select"
                className="bg-secondary/50 border-border/60"
              >
                <SelectValue placeholder="Select a position" />
              </SelectTrigger>
              <SelectContent>
                {positions.map((pos) => (
                  <SelectItem key={pos} value={pos}>
                    {pos}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="reason" className="font-600 text-sm">
            Why do you want to join? *
          </Label>
          <Textarea
            id="reason"
            required
            rows={4}
            placeholder="Tell us why you want to be part of Kod4Br Valley Roleplay and what you'll bring to the community..."
            value={form.reason}
            onChange={(e) => setForm((p) => ({ ...p, reason: e.target.value }))}
            data-ocid="apply.textarea"
            className="bg-secondary/50 border-border/60 resize-none"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="experience" className="font-600 text-sm">
            Previous Roleplay Experience
          </Label>
          <Textarea
            id="experience"
            rows={3}
            placeholder="Describe any previous GTA RP or other roleplay experience you have..."
            value={form.experience}
            onChange={(e) =>
              setForm((p) => ({ ...p, experience: e.target.value }))
            }
            data-ocid="apply.textarea"
            className="bg-secondary/50 border-border/60 resize-none"
          />
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isPending}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-600 gap-2"
          data-ocid="apply.submit_button"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
            </>
          ) : (
            <>
              Submit Application <FileText className="w-4 h-4" />
            </>
          )}
        </Button>
      </motion.form>
    </div>
  );
}
