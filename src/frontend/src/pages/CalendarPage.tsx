import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, Clock, MapPin, Tag } from "lucide-react";
import { motion } from "motion/react";
import type { Event } from "../backend.d";
import { useGetAllEvents } from "../hooks/useQueries";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

const eventTypeColors: Record<string, string> = {
  Community: "bg-primary/15 text-primary border-primary/30",
  Recruitment: "bg-green-500/15 text-green-400 border-green-500/30",
  Government: "bg-gold/15 text-gold border-gold/30",
  Training: "bg-accent/15 text-accent border-accent/30",
  Default: "bg-muted/30 text-muted-foreground border-border/50",
};

function formatDate(timestamp: bigint) {
  const d = new Date(Number(timestamp));
  return {
    day: d.getDate(),
    month: d.toLocaleString("default", { month: "short" }).toUpperCase(),
    year: d.getFullYear(),
    time: d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    full: d.toLocaleDateString("default", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  };
}

function EventCard({ event, index }: { event: Event; index: number }) {
  const date = formatDate(event.date);
  const colorClass =
    eventTypeColors[event.eventType] ?? eventTypeColors.Default;
  const isPast = Number(event.date) < Date.now();

  return (
    <motion.div
      variants={itemVariants}
      data-ocid={`calendar.item.${index + 1}`}
      className={`group flex gap-5 p-5 rounded-xl border bg-card transition-all duration-300 hover:-translate-y-0.5 ${
        isPast
          ? "border-border/30 opacity-60"
          : "border-border/50 hover:border-primary/40"
      }`}
    >
      {/* Date Block */}
      <div className="shrink-0 w-16 h-16 rounded-xl bg-primary/10 border border-primary/20 flex flex-col items-center justify-center">
        <span className="font-display font-800 text-2xl text-primary leading-none">
          {date.day}
        </span>
        <span className="text-muted-foreground text-xs font-600 tracking-widest">
          {date.month}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3 mb-1.5">
          <h3 className="font-display font-700 text-base leading-tight">
            {event.title}
          </h3>
          <Badge variant="outline" className={`shrink-0 text-xs ${colorClass}`}>
            <Tag className="w-2.5 h-2.5 mr-1" />
            {event.eventType}
          </Badge>
        </div>
        <p className="text-muted-foreground text-sm leading-relaxed mb-3 line-clamp-2">
          {event.description}
        </p>
        <div className="flex flex-wrap gap-4">
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" />
            {event.location}
          </span>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            {date.full}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function CalendarPage() {
  const { data: events, isLoading } = useGetAllEvents();

  const sorted = events
    ? [...events].sort((a, b) => Number(a.date) - Number(b.date))
    : [];
  const upcoming = sorted.filter((e) => Number(e.date) >= Date.now());
  const past = sorted.filter((e) => Number(e.date) < Date.now());

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 text-gold text-xs font-600 uppercase tracking-wider mb-6">
          <Calendar className="w-3.5 h-3.5" />
          Events Calendar
        </div>
        <h1 className="font-display text-5xl font-800 mb-4">
          Upcoming <span className="text-gradient-gold">Events</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto">
          Don't miss a thing. Stay up to date with all community events,
          training sessions, and special occasions.
        </p>
      </motion.div>

      {isLoading ? (
        <div className="space-y-4" data-ocid="calendar.loading_state">
          {["a", "b", "c", "d", "e"].map((skKey) => (
            <div
              key={skKey}
              className="flex gap-5 p-5 rounded-xl border border-border/50 bg-card"
            >
              <Skeleton className="w-16 h-16 rounded-xl shrink-0" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-3/4" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {upcoming.length > 0 && (
            <div>
              <h2 className="font-display font-700 text-xl mb-4 text-foreground/80">
                <span className="text-primary mr-2">●</span> Upcoming
              </h2>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                {upcoming.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </motion.div>
            </div>
          )}
          {past.length > 0 && (
            <div>
              <h2 className="font-display font-700 text-xl mb-4 text-muted-foreground">
                <span className="mr-2">○</span> Past Events
              </h2>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                {past.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </motion.div>
            </div>
          )}
          {events?.length === 0 && (
            <div
              className="text-center py-20 text-muted-foreground"
              data-ocid="calendar.empty_state"
            >
              <Calendar className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-500">No events scheduled yet.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
