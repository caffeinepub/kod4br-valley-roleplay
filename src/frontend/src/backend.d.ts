import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StaffMember {
    id: string;
    bio: string;
    name: string;
    role: string;
    avatarUrl: string;
    department: string;
}
export interface Department {
    id: string;
    name: string;
    description: string;
    requirements: string;
    isRecruiting: boolean;
    badgeColor: string;
}
export interface Application {
    id: string;
    age: bigint;
    status: Variant_pending_approved_rejected;
    name: string;
    positionApplied: string;
    experience: string;
    discordUsername: string;
    reason: string;
}
export type Time = bigint;
export interface Rule {
    title: string;
    description: string;
}
export interface Event {
    id: string;
    title: string;
    date: Time;
    description: string;
    location: string;
    eventType: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export enum Variant_pending_approved_rejected {
    pending = "pending",
    approved = "approved",
    rejected = "rejected"
}
export interface backendInterface {
    addDepartment(name: string, description: string, badgeColor: string, requirements: string, isRecruiting: boolean): Promise<string>;
    addEvent(title: string, description: string, date: Time, location: string, eventType: string): Promise<string>;
    addRule(title: string, description: string): Promise<void>;
    addStaffMember(name: string, role: string, department: string, avatarUrl: string, bio: string): Promise<string>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllApplications(): Promise<Array<Application>>;
    getAllDepartments(): Promise<Array<Department>>;
    getAllEvents(): Promise<Array<Event>>;
    getAllRules(): Promise<Array<Rule>>;
    getAllStaffMembers(): Promise<Array<StaffMember>>;
    getApplicationsByStatus(status: Variant_pending_approved_rejected): Promise<Array<Application>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    removeDepartment(id: string): Promise<void>;
    removeEvent(id: string): Promise<void>;
    removeRule(index: bigint): Promise<void>;
    removeStaffMember(id: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitApplication(name: string, discordUsername: string, age: bigint, positionApplied: string, reason: string, experience: string): Promise<string>;
    updateApplicationStatus(id: string, status: Variant_pending_approved_rejected): Promise<void>;
    updateDepartment(id: string, name: string, description: string, badgeColor: string, requirements: string, isRecruiting: boolean): Promise<void>;
    updateEvent(id: string, title: string, description: string, date: Time, location: string, eventType: string): Promise<void>;
    updateRule(index: bigint, title: string, description: string): Promise<void>;
    updateStaffMember(id: string, name: string, role: string, department: string, avatarUrl: string, bio: string): Promise<void>;
}
