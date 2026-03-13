import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Shield, User } from "lucide-react";
import { motion } from "motion/react";
import { useGetAllStaffMembers } from "../hooks/useQueries";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const deptColors: Record<string, string> = {
  Administration: "bg-gold/15 text-gold border-gold/30",
  "Los Santos Police Dept.": "bg-primary/15 text-primary border-primary/30",
  "Fire & EMS": "bg-destructive/15 text-destructive border-destructive/30",
  "Blaine County Sheriff":
    "bg-purple-500/15 text-purple-400 border-purple-500/30",
  "City Government": "bg-amber-500/15 text-amber-400 border-amber-500/30",
};

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function StaffTeam() {
  const { data: staff, isLoading } = useGetAllStaffMembers();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-primary text-xs font-600 uppercase tracking-wider mb-6">
          <Shield className="w-3.5 h-3.5" />
          Our Team
        </div>
        <h1 className="font-display text-5xl font-800 mb-4">
          Meet the <span className="text-gradient-blue">Staff Team</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Dedicated administrators and moderators keeping Kod4Br Valley Roleplay
          fair, fun, and immersive.
        </p>
      </motion.div>

      {/* Staff Grid */}
      {isLoading ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="staff.loading_state"
        >
          {["a", "b", "c", "d", "e", "f"].map((skKey) => (
            <div
              key={skKey}
              className="p-6 rounded-xl border border-border/50 bg-card"
            >
              <div className="flex items-center gap-4 mb-4">
                <Skeleton className="w-14 h-14 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-24" />
                </div>
              </div>
              <Skeleton className="h-16 w-full rounded" />
            </div>
          ))}
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {staff?.map((member, i) => (
            <motion.div
              key={member.id}
              variants={itemVariants}
              data-ocid={`staff.item.${i + 1}`}
              className="group p-6 rounded-xl border border-border/50 bg-card hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Avatar + Name */}
              <div className="flex items-center gap-4 mb-4">
                <div className="relative">
                  {member.avatarUrl ? (
                    <img
                      src={member.avatarUrl}
                      alt={member.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-primary/30"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center">
                      <span className="font-display font-700 text-lg text-primary">
                        {getInitials(member.name)}
                      </span>
                    </div>
                  )}
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-card" />
                </div>
                <div>
                  <h3 className="font-display font-700 text-base leading-tight">
                    {member.name}
                  </h3>
                  <p className="text-primary text-sm font-500">{member.role}</p>
                </div>
              </div>

              <Badge
                variant="outline"
                className={`text-xs mb-3 ${deptColors[member.department] ?? "bg-muted/30 text-muted-foreground border-border/50"}`}
              >
                {member.department}
              </Badge>

              {member.bio && (
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                  {member.bio}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      )}

      {staff?.length === 0 && !isLoading && (
        <div
          className="text-center py-20 text-muted-foreground"
          data-ocid="staff.empty_state"
        >
          <User className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="text-lg font-500">No staff members found.</p>
        </div>
      )}
    </div>
  );
}
