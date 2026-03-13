import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  Building2,
  CheckCircle,
  ChevronRight,
  Users,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useGetAllDepartments } from "../hooks/useQueries";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Departments() {
  const { data: departments, isLoading } = useGetAllDepartments();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-1.5 text-accent text-xs font-600 uppercase tracking-wider mb-6">
          <Building2 className="w-3.5 h-3.5" />
          Departments
        </div>
        <h1 className="font-display text-5xl font-800 mb-4">
          Find Your <span className="text-gradient-blue">Department</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          From law enforcement to civilian life, every role in the city needs to
          be filled. Where do you belong?
        </p>
      </motion.div>

      {isLoading ? (
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="departments.loading_state"
        >
          {["a", "b", "c", "d", "e", "f"].map((skKey) => (
            <div
              key={skKey}
              className="p-6 rounded-xl border border-border/50 bg-card"
            >
              <Skeleton className="h-5 w-40 mb-3" />
              <Skeleton className="h-16 w-full mb-4" />
              <Skeleton className="h-8 w-24" />
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {departments?.map((dept, i) => (
            <motion.div
              key={dept.id}
              variants={itemVariants}
              data-ocid={`departments.item.${i + 1}`}
              className="group flex flex-col p-6 rounded-xl border border-border/50 bg-card hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Top accent bar based on badgeColor */}
              <div
                className="w-10 h-1 rounded-full mb-4"
                style={{
                  backgroundColor: dept.badgeColor || "oklch(0.65 0.18 240)",
                }}
              />

              <div className="flex items-start justify-between mb-3">
                <h3 className="font-display font-700 text-lg leading-tight flex-1 mr-3">
                  {dept.name}
                </h3>
                <Badge
                  variant="outline"
                  className={`shrink-0 text-xs ${
                    dept.isRecruiting
                      ? "bg-green-500/15 text-green-400 border-green-500/30"
                      : "bg-muted/30 text-muted-foreground border-border/50"
                  }`}
                >
                  {dept.isRecruiting ? (
                    <>
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Recruiting
                    </>
                  ) : (
                    <>
                      <XCircle className="w-3 h-3 mr-1" />
                      Closed
                    </>
                  )}
                </Badge>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                {dept.description}
              </p>

              {dept.requirements && (
                <div className="bg-secondary/50 rounded-lg p-3 mb-4">
                  <p className="text-xs font-600 text-muted-foreground uppercase tracking-wide mb-1">
                    Requirements
                  </p>
                  <p className="text-sm text-foreground/80">
                    {dept.requirements}
                  </p>
                </div>
              )}

              {dept.isRecruiting && (
                <Link to="/apply" data-ocid="departments.primary_button">
                  <Button
                    size="sm"
                    className="w-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 gap-1.5 font-500"
                    variant="ghost"
                  >
                    Apply to {dept.name.split(" ")[0]}
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Button>
                </Link>
              )}
            </motion.div>
          ))}
        </motion.div>
      )}

      {departments?.length === 0 && !isLoading && (
        <div
          className="text-center py-20 text-muted-foreground"
          data-ocid="departments.empty_state"
        >
          <Building2 className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="text-lg font-500">No departments found.</p>
        </div>
      )}
    </div>
  );
}
