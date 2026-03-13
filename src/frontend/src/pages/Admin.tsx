import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  Building2,
  Calendar,
  CheckCircle,
  Clock,
  FileText,
  Loader2,
  LogIn,
  Plus,
  Settings,
  Trash2,
  Users,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { Variant_pending_approved_rejected } from "../backend.d";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useAddEvent,
  useAddRule,
  useAddStaffMember,
  useGetAllApplications,
  useGetAllEvents,
  useGetAllRules,
  useGetAllStaffMembers,
  useIsAdmin,
  useRemoveEvent,
  useRemoveRule,
  useRemoveStaffMember,
  useUpdateApplicationStatus,
} from "../hooks/useQueries";

function LoginPrompt() {
  const { login, loginStatus } = useInternetIdentity();
  return (
    <div className="max-w-md mx-auto px-4 py-32 text-center">
      <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center mx-auto mb-6">
        <Settings className="w-8 h-8 text-primary" />
      </div>
      <h2 className="font-display text-3xl font-800 mb-3">
        Admin Access Required
      </h2>
      <p className="text-muted-foreground mb-8">
        You must be logged in as an admin to access this panel.
      </p>
      <Button
        onClick={login}
        disabled={loginStatus === "logging-in"}
        size="lg"
        className="gap-2 bg-primary hover:bg-primary/90"
        data-ocid="admin.primary_button"
      >
        {loginStatus === "logging-in" ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <LogIn className="w-4 h-4" />
        )}
        Login to Continue
      </Button>
    </div>
  );
}

const statusBadge = (status: Variant_pending_approved_rejected) => {
  if (status === Variant_pending_approved_rejected.approved)
    return (
      <Badge
        className="bg-green-500/15 text-green-400 border-green-500/30"
        variant="outline"
      >
        <CheckCircle className="w-3 h-3 mr-1" />
        Approved
      </Badge>
    );
  if (status === Variant_pending_approved_rejected.rejected)
    return (
      <Badge
        className="bg-destructive/15 text-destructive border-destructive/30"
        variant="outline"
      >
        <XCircle className="w-3 h-3 mr-1" />
        Rejected
      </Badge>
    );
  return (
    <Badge className="bg-gold/15 text-gold border-gold/30" variant="outline">
      <Clock className="w-3 h-3 mr-1" />
      Pending
    </Badge>
  );
};

export default function Admin() {
  const { identity, loginStatus } = useInternetIdentity();
  const isLoggedIn = loginStatus === "success" && !!identity;
  const { data: isAdmin, isLoading: adminLoading } = useIsAdmin();

  const { data: applications } = useGetAllApplications();
  const { data: staff } = useGetAllStaffMembers();
  const { data: events } = useGetAllEvents();
  const { data: rules } = useGetAllRules();

  const updateStatus = useUpdateApplicationStatus();
  const addStaffMutation = useAddStaffMember();
  const removeStaffMutation = useRemoveStaffMember();
  const addEventMutation = useAddEvent();
  const removeEventMutation = useRemoveEvent();
  const addRuleMutation = useAddRule();
  const removeRuleMutation = useRemoveRule();

  // Staff form
  const [staffForm, setStaffForm] = useState({
    name: "",
    role: "",
    department: "",
    avatarUrl: "",
    bio: "",
  });
  // Event form
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    eventType: "Community",
  });
  // Rule form
  const [ruleForm, setRuleForm] = useState({ title: "", description: "" });

  if (!isLoggedIn) return <LoginPrompt />;
  if (adminLoading)
    return (
      <div
        className="flex items-center justify-center py-32"
        data-ocid="admin.loading_state"
      >
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  if (!isAdmin)
    return (
      <div
        className="max-w-md mx-auto px-4 py-32 text-center"
        data-ocid="admin.error_state"
      >
        <XCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
        <h2 className="font-display text-2xl font-700 mb-2">Access Denied</h2>
        <p className="text-muted-foreground">
          You don't have admin privileges.
        </p>
      </div>
    );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <div className="flex items-center gap-3 mb-2">
          <Settings className="w-6 h-6 text-gold" />
          <h1 className="font-display text-4xl font-800">
            Admin <span className="text-gradient-gold">Panel</span>
          </h1>
        </div>
        <p className="text-muted-foreground">
          Manage all server content from one place.
        </p>
      </motion.div>

      <Tabs defaultValue="applications" data-ocid="admin.panel">
        <TabsList className="bg-card border border-border/50 mb-8 flex-wrap h-auto gap-1 p-1">
          <TabsTrigger
            value="applications"
            data-ocid="admin.tab"
            className="gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            Applications
            {applications && applications.length > 0 && (
              <Badge
                className="ml-1 bg-primary/20 text-primary text-xs px-1.5 py-0"
                variant="secondary"
              >
                {
                  applications.filter(
                    (a) =>
                      a.status === Variant_pending_approved_rejected.pending,
                  ).length
                }
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="staff" data-ocid="admin.tab" className="gap-1.5">
            <Users className="w-3.5 h-3.5" />
            Staff
          </TabsTrigger>
          <TabsTrigger value="events" data-ocid="admin.tab" className="gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            Events
          </TabsTrigger>
          <TabsTrigger value="rules" data-ocid="admin.tab" className="gap-1.5">
            <BookOpen className="w-3.5 h-3.5" />
            Guidelines
          </TabsTrigger>
        </TabsList>

        {/* Applications Tab */}
        <TabsContent value="applications">
          <div className="rounded-xl border border-border/50 bg-card overflow-hidden">
            <div className="px-6 py-4 border-b border-border/50">
              <h2 className="font-display font-700 text-lg">
                All Applications
              </h2>
            </div>
            {!applications || applications.length === 0 ? (
              <div
                className="py-16 text-center text-muted-foreground"
                data-ocid="admin.empty_state"
              >
                <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
                <p>No applications yet.</p>
              </div>
            ) : (
              <Table data-ocid="admin.table">
                <TableHeader>
                  <TableRow className="border-border/50">
                    <TableHead>Name</TableHead>
                    <TableHead>Discord</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {applications.map((app, i) => (
                    <TableRow
                      key={app.id}
                      className="border-border/50"
                      data-ocid={`admin.row.${i + 1}`}
                    >
                      <TableCell className="font-500">{app.name}</TableCell>
                      <TableCell className="text-muted-foreground">
                        {app.discordUsername}
                      </TableCell>
                      <TableCell>{app.age.toString()}</TableCell>
                      <TableCell>{app.positionApplied}</TableCell>
                      <TableCell>{statusBadge(app.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          {app.status !==
                            Variant_pending_approved_rejected.approved && (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-green-400 hover:bg-green-500/15 text-xs gap-1"
                              disabled={updateStatus.isPending}
                              onClick={() =>
                                updateStatus
                                  .mutateAsync({
                                    id: app.id,
                                    status:
                                      Variant_pending_approved_rejected.approved,
                                  })
                                  .then(() => toast.success("Approved!"))
                              }
                              data-ocid="admin.confirm_button"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              Approve
                            </Button>
                          )}
                          {app.status !==
                            Variant_pending_approved_rejected.rejected && (
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-destructive hover:bg-destructive/15 text-xs gap-1"
                              disabled={updateStatus.isPending}
                              onClick={() =>
                                updateStatus
                                  .mutateAsync({
                                    id: app.id,
                                    status:
                                      Variant_pending_approved_rejected.rejected,
                                  })
                                  .then(() => toast.error("Rejected"))
                              }
                              data-ocid="admin.delete_button"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              Reject
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </TabsContent>

        {/* Staff Tab */}
        <TabsContent value="staff">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Add Staff Form */}
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h3 className="font-display font-700 mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4 text-primary" />
                Add Staff Member
              </h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-xs font-600">Name</Label>
                  <Input
                    value={staffForm.name}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, name: e.target.value }))
                    }
                    placeholder="Full name"
                    className="mt-1 bg-secondary/50"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs font-600">Role</Label>
                  <Input
                    value={staffForm.role}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, role: e.target.value }))
                    }
                    placeholder="e.g. Moderator"
                    className="mt-1 bg-secondary/50"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs font-600">Department</Label>
                  <Input
                    value={staffForm.department}
                    onChange={(e) =>
                      setStaffForm((p) => ({
                        ...p,
                        department: e.target.value,
                      }))
                    }
                    placeholder="Department name"
                    className="mt-1 bg-secondary/50"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs font-600">
                    Avatar URL (optional)
                  </Label>
                  <Input
                    value={staffForm.avatarUrl}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, avatarUrl: e.target.value }))
                    }
                    placeholder="https://..."
                    className="mt-1 bg-secondary/50"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs font-600">Bio</Label>
                  <Textarea
                    value={staffForm.bio}
                    onChange={(e) =>
                      setStaffForm((p) => ({ ...p, bio: e.target.value }))
                    }
                    placeholder="Short bio"
                    rows={3}
                    className="mt-1 bg-secondary/50 resize-none"
                    data-ocid="admin.textarea"
                  />
                </div>
                <Button
                  className="w-full gap-1.5 bg-primary hover:bg-primary/90"
                  disabled={addStaffMutation.isPending}
                  onClick={async () => {
                    if (!staffForm.name) return;
                    await addStaffMutation.mutateAsync(staffForm);
                    setStaffForm({
                      name: "",
                      role: "",
                      department: "",
                      avatarUrl: "",
                      bio: "",
                    });
                    toast.success("Staff member added!");
                  }}
                  data-ocid="admin.submit_button"
                >
                  {addStaffMutation.isPending ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                  Add Member
                </Button>
              </div>
            </div>

            {/* Staff List */}
            <div className="lg:col-span-2 bg-card border border-border/50 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-border/50">
                <h3 className="font-display font-700">
                  Current Staff ({staff?.length ?? 0})
                </h3>
              </div>
              <div className="divide-y divide-border/50">
                {staff?.map((member, i) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between px-6 py-3"
                    data-ocid={`admin.row.${i + 1}`}
                  >
                    <div>
                      <p className="font-600 text-sm">{member.name}</p>
                      <p className="text-muted-foreground text-xs">
                        {member.role} · {member.department}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:bg-destructive/15"
                      onClick={() =>
                        removeStaffMutation
                          .mutateAsync(member.id)
                          .then(() => toast.success("Removed"))
                      }
                      data-ocid="admin.delete_button"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Events Tab */}
        <TabsContent value="events">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h3 className="font-display font-700 mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4 text-gold" />
                Add Event
              </h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-xs font-600">Title</Label>
                  <Input
                    value={eventForm.title}
                    onChange={(e) =>
                      setEventForm((p) => ({ ...p, title: e.target.value }))
                    }
                    placeholder="Event title"
                    className="mt-1 bg-secondary/50"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs font-600">Description</Label>
                  <Textarea
                    value={eventForm.description}
                    onChange={(e) =>
                      setEventForm((p) => ({
                        ...p,
                        description: e.target.value,
                      }))
                    }
                    rows={3}
                    placeholder="Details"
                    className="mt-1 bg-secondary/50 resize-none"
                    data-ocid="admin.textarea"
                  />
                </div>
                <div>
                  <Label className="text-xs font-600">Date & Time</Label>
                  <Input
                    type="datetime-local"
                    value={eventForm.date}
                    onChange={(e) =>
                      setEventForm((p) => ({ ...p, date: e.target.value }))
                    }
                    className="mt-1 bg-secondary/50"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs font-600">Location</Label>
                  <Input
                    value={eventForm.location}
                    onChange={(e) =>
                      setEventForm((p) => ({ ...p, location: e.target.value }))
                    }
                    placeholder="Location"
                    className="mt-1 bg-secondary/50"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs font-600">Event Type</Label>
                  <Input
                    value={eventForm.eventType}
                    onChange={(e) =>
                      setEventForm((p) => ({ ...p, eventType: e.target.value }))
                    }
                    placeholder="Community, Training.."
                    className="mt-1 bg-secondary/50"
                    data-ocid="admin.input"
                  />
                </div>
                <Button
                  className="w-full gap-1.5 bg-gold text-background hover:bg-gold/90"
                  disabled={addEventMutation.isPending}
                  onClick={async () => {
                    if (!eventForm.title || !eventForm.date) return;
                    await addEventMutation.mutateAsync({
                      ...eventForm,
                      date: new Date(eventForm.date).getTime(),
                    });
                    setEventForm({
                      title: "",
                      description: "",
                      date: "",
                      location: "",
                      eventType: "Community",
                    });
                    toast.success("Event added!");
                  }}
                  data-ocid="admin.submit_button"
                >
                  {addEventMutation.isPending ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                  Add Event
                </Button>
              </div>
            </div>
            <div className="lg:col-span-2 bg-card border border-border/50 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-border/50">
                <h3 className="font-display font-700">
                  Events ({events?.length ?? 0})
                </h3>
              </div>
              <div className="divide-y divide-border/50">
                {events?.map((ev, i) => (
                  <div
                    key={ev.id}
                    className="flex items-center justify-between px-6 py-3"
                    data-ocid={`admin.row.${i + 1}`}
                  >
                    <div>
                      <p className="font-600 text-sm">{ev.title}</p>
                      <p className="text-muted-foreground text-xs">
                        {new Date(Number(ev.date)).toLocaleDateString()} ·{" "}
                        {ev.location}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:bg-destructive/15"
                      onClick={() =>
                        removeEventMutation
                          .mutateAsync(ev.id)
                          .then(() => toast.success("Removed"))
                      }
                      data-ocid="admin.delete_button"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Rules Tab */}
        <TabsContent value="rules">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h3 className="font-display font-700 mb-4 flex items-center gap-2">
                <Plus className="w-4 h-4 text-destructive" />
                Add Rule
              </h3>
              <div className="space-y-3">
                <div>
                  <Label className="text-xs font-600">Title</Label>
                  <Input
                    value={ruleForm.title}
                    onChange={(e) =>
                      setRuleForm((p) => ({ ...p, title: e.target.value }))
                    }
                    placeholder="Rule title"
                    className="mt-1 bg-secondary/50"
                    data-ocid="admin.input"
                  />
                </div>
                <div>
                  <Label className="text-xs font-600">Description</Label>
                  <Textarea
                    value={ruleForm.description}
                    onChange={(e) =>
                      setRuleForm((p) => ({
                        ...p,
                        description: e.target.value,
                      }))
                    }
                    rows={4}
                    placeholder="Detailed rule explanation"
                    className="mt-1 bg-secondary/50 resize-none"
                    data-ocid="admin.textarea"
                  />
                </div>
                <Button
                  className="w-full gap-1.5 bg-destructive hover:bg-destructive/90"
                  disabled={addRuleMutation.isPending}
                  onClick={async () => {
                    if (!ruleForm.title) return;
                    await addRuleMutation.mutateAsync(ruleForm);
                    setRuleForm({ title: "", description: "" });
                    toast.success("Rule added!");
                  }}
                  data-ocid="admin.submit_button"
                >
                  {addRuleMutation.isPending ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                  Add Rule
                </Button>
              </div>
            </div>
            <div className="lg:col-span-2 bg-card border border-border/50 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-border/50">
                <h3 className="font-display font-700">
                  Rules ({rules?.length ?? 0})
                </h3>
              </div>
              <div className="divide-y divide-border/50">
                {rules?.map((rule, i) => (
                  <div
                    key={rule.title}
                    className="flex items-center justify-between px-6 py-3"
                    data-ocid={`admin.row.${i + 1}`}
                  >
                    <div className="flex-1 mr-4">
                      <p className="font-600 text-sm">{rule.title}</p>
                      <p className="text-muted-foreground text-xs line-clamp-1">
                        {rule.description}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:bg-destructive/15 shrink-0"
                      onClick={() =>
                        removeRuleMutation
                          .mutateAsync(i)
                          .then(() => toast.success("Removed"))
                      }
                      data-ocid="admin.delete_button"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
