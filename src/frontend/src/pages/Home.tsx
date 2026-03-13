import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  Building2,
  Calendar,
  ChevronRight,
  Shield,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import {
  useGetAllDepartments,
  useGetAllEvents,
  useGetAllStaffMembers,
} from "../hooks/useQueries";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

const features = [
  {
    icon: Users,
    title: "Staff Team",
    desc: "Dedicated admins & moderators keeping the experience fair and immersive.",
    to: "/staff",
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    icon: Building2,
    title: "Departments",
    desc: "Police, Fire, EMS, Government, Civilians — find your role in the city.",
    to: "/departments",
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    icon: Calendar,
    title: "Events Calendar",
    desc: "Weekly events, training sessions, and community get-togethers.",
    to: "/calendar",
    color: "text-gold",
    bg: "bg-gold/10",
  },
  {
    icon: BookOpen,
    title: "Guidelines",
    desc: "Clear, fair rules that ensure everyone has a great experience.",
    to: "/guidelines",
    color: "text-destructive",
    bg: "bg-destructive/10",
  },
];

export default function Home() {
  const { data: staff } = useGetAllStaffMembers();
  const { data: departments } = useGetAllDepartments();
  const { data: events } = useGetAllEvents();

  const stats = [
    { label: "Staff Members", value: staff?.length ?? 0, icon: Shield },
    { label: "Departments", value: departments?.length ?? 0, icon: Building2 },
    { label: "Upcoming Events", value: events?.length ?? 0, icon: Calendar },
    { label: "Active Rules", value: 10, icon: BookOpen },
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section
        className="relative min-h-[90vh] flex items-center"
        data-ocid="home.section"
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-city.dim_1400x600.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-background/75" />
        <div className="absolute inset-0 hero-gradient" />
        <div
          className="absolute inset-0 opacity-20 bg-noise"
          style={{ backgroundSize: "200px 200px" }}
        />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.65 0.18 240 / 0.5) 1px, transparent 1px), linear-gradient(90deg, oklch(0.65 0.18 240 / 0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-3xl"
          >
            <motion.div variants={itemVariants}>
              <Badge className="mb-6 bg-primary/20 text-primary border-primary/30 font-500 tracking-wider uppercase text-xs px-3 py-1">
                <Zap className="w-3 h-3 mr-1.5" />
                Now Recruiting
              </Badge>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-800 leading-[1.05] mb-6"
            >
              <span className="text-gradient-gold block">Kod4Br</span>
              <span className="text-foreground">Valley Roleplay</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-muted-foreground text-lg sm:text-xl leading-relaxed mb-10 max-w-xl"
            >
              San Andreas' most immersive GTA V roleplay community. Write your
              story, join a department, and shape the city of Valley.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4"
            >
              <Link to="/apply" data-ocid="home.primary_button">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground font-600 gap-2 shadow-glow"
                >
                  Apply Now
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/departments" data-ocid="home.secondary_button">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-border/60 hover:bg-secondary font-600 gap-2"
                >
                  View Departments
                  <Building2 className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
            className="w-0.5 h-10 bg-gradient-to-b from-primary/60 to-transparent rounded-full"
          />
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-border/50 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="text-center"
                data-ocid="home.card"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-3">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="font-display text-3xl font-800 text-gradient-blue">
                  {stat.value}+
                </div>
                <div className="text-muted-foreground text-sm mt-1">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-4xl font-800 mb-4">
              Everything you need to{" "}
              <span className="text-gradient-blue">rule the city</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Built for serious roleplayers. Designed for every story.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {features.map((feat) => (
              <motion.div key={feat.title} variants={itemVariants}>
                <Link to={feat.to} data-ocid="home.card">
                  <div className="group relative p-6 rounded-xl border border-border/50 bg-card hover:border-primary/40 transition-all duration-300 hover:bg-card/80 hover:-translate-y-1 cursor-pointer h-full">
                    <div
                      className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${feat.bg} mb-4`}
                    >
                      <feat.icon className={`w-5 h-5 ${feat.color}`} />
                    </div>
                    <h3 className="font-display font-700 text-lg mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feat.desc}
                    </p>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors mt-3" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-accent/5 p-10 text-center shadow-glow"
          >
            <div
              className="absolute inset-0 opacity-10 bg-noise"
              style={{ backgroundSize: "200px 200px" }}
            />
            <Star className="w-10 h-10 text-gold mx-auto mb-5 opacity-80" />
            <h2 className="font-display text-4xl font-800 mb-4">
              Ready to join the{" "}
              <span className="text-gradient-gold">Valley?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              Applications are open. Choose your department and start your story
              today.
            </p>
            <Link to="/apply" data-ocid="home.primary_button">
              <Button
                size="lg"
                className="bg-gold text-background hover:bg-gold/90 font-700 shadow-glow-gold gap-2"
              >
                Submit Application
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
