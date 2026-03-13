import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Application } from "../backend.d";
import type { Variant_pending_approved_rejected } from "../backend.d";
import {
  sampleDepartments,
  sampleEvents,
  sampleRules,
  sampleStaff,
} from "../data/sampleData";
import { useActor } from "./useActor";

export function useGetAllStaffMembers() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["staffMembers"],
    queryFn: async () => {
      if (!actor) return sampleStaff;
      const result = await actor.getAllStaffMembers();
      return result.length > 0 ? result : sampleStaff;
    },
    enabled: !isFetching,
    placeholderData: sampleStaff,
  });
}

export function useGetAllDepartments() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["departments"],
    queryFn: async () => {
      if (!actor) return sampleDepartments;
      const result = await actor.getAllDepartments();
      return result.length > 0 ? result : sampleDepartments;
    },
    enabled: !isFetching,
    placeholderData: sampleDepartments,
  });
}

export function useGetAllEvents() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return sampleEvents;
      const result = await actor.getAllEvents();
      return result.length > 0 ? result : sampleEvents;
    },
    enabled: !isFetching,
    placeholderData: sampleEvents,
  });
}

export function useGetAllRules() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["rules"],
    queryFn: async () => {
      if (!actor) return sampleRules;
      const result = await actor.getAllRules();
      return result.length > 0 ? result : sampleRules;
    },
    enabled: !isFetching,
    placeholderData: sampleRules,
  });
}

export function useGetAllApplications() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["applications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllApplications();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitApplication() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      discordUsername: string;
      age: number;
      positionApplied: string;
      reason: string;
      experience: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitApplication(
        data.name,
        data.discordUsername,
        BigInt(data.age),
        data.positionApplied,
        data.reason,
        data.experience,
      );
    },
  });
}

export function useUpdateApplicationStatus() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: Variant_pending_approved_rejected;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateApplicationStatus(id, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["applications"] });
    },
  });
}

export function useAddStaffMember() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      role: string;
      department: string;
      avatarUrl: string;
      bio: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addStaffMember(
        data.name,
        data.role,
        data.department,
        data.avatarUrl,
        data.bio,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["staffMembers"] });
    },
  });
}

export function useRemoveStaffMember() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.removeStaffMember(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["staffMembers"] });
    },
  });
}

export function useAddEvent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      date: number;
      location: string;
      eventType: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addEvent(
        data.title,
        data.description,
        BigInt(data.date),
        data.location,
        data.eventType,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export function useRemoveEvent() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.removeEvent(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

export function useAddRule() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { title: string; description: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addRule(data.title, data.description);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rules"] });
    },
  });
}

export function useRemoveRule() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (index: number) => {
      if (!actor) throw new Error("Not connected");
      return actor.removeRule(BigInt(index));
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["rules"] });
    },
  });
}

export function useAddDepartment() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      description: string;
      badgeColor: string;
      requirements: string;
      isRecruiting: boolean;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addDepartment(
        data.name,
        data.description,
        data.badgeColor,
        data.requirements,
        data.isRecruiting,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["departments"] });
    },
  });
}

export function useRemoveDepartment() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.removeDepartment(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["departments"] });
    },
  });
}
