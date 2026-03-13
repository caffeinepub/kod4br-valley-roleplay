import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import { useGetAllRules } from "../hooks/useQueries";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } },
};
const itemVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export default function Guidelines() {
  const { data: rules, isLoading } = useGetAllRules();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 bg-destructive/10 border border-destructive/20 rounded-full px-4 py-1.5 text-destructive text-xs font-600 uppercase tracking-wider mb-6">
          <BookOpen className="w-3.5 h-3.5" />
          Community Guidelines
        </div>
        <h1 className="font-display text-5xl font-800 mb-4">
          Server <span className="text-gradient-blue">Rules</span>
        </h1>
        <p className="text-muted-foreground text-lg">
          These rules exist to protect everyone's experience. Ignorance is not
          an excuse — read carefully.
        </p>
      </motion.div>

      {/* Warning Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex items-start gap-3 p-4 rounded-xl border border-gold/30 bg-gold/5 mb-10"
      >
        <AlertTriangle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
        <p className="text-sm text-muted-foreground">
          Violation of any rule may result in a warning, kick, or permanent ban
          at staff discretion. For appeals, contact a senior admin through the
          official Discord.
        </p>
      </motion.div>

      {isLoading ? (
        <div className="space-y-4" data-ocid="guidelines.loading_state">
          {["a", "b", "c", "d", "e", "f", "g", "h"].map((skKey) => (
            <div
              key={skKey}
              className="p-5 rounded-xl border border-border/50 bg-card"
            >
              <Skeleton className="h-4 w-48 mb-3" />
              <Skeleton className="h-14 w-full" />
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-4"
        >
          {rules?.map((rule, i) => (
            <motion.div
              key={rule.title}
              variants={itemVariants}
              data-ocid={`guidelines.item.${i + 1}`}
              className="group flex gap-4 p-5 rounded-xl border border-border/50 bg-card hover:border-primary/30 transition-all duration-300"
            >
              <div className="shrink-0 w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <span className="font-display font-800 text-sm text-primary">
                  {i + 1}
                </span>
              </div>
              <div>
                <h3 className="font-display font-700 text-base mb-1.5">
                  {rule.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {rule.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {rules?.length === 0 && !isLoading && (
        <div
          className="text-center py-20 text-muted-foreground"
          data-ocid="guidelines.empty_state"
        >
          <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="text-lg font-500">No guidelines published yet.</p>
        </div>
      )}
    </div>
  );
}
