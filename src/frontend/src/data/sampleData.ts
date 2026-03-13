import type { Department, Event, Rule, StaffMember } from "../backend.d";
import { Variant_pending_approved_rejected } from "../backend.d";

export const sampleStaff: StaffMember[] = [
  {
    id: "s1",
    name: "Commander Reyes",
    role: "Founder & Head Admin",
    department: "Administration",
    avatarUrl: "",
    bio: "Founding member of Kod4Br Valley Roleplay. Responsible for overall server direction and community welfare.",
  },
  {
    id: "s2",
    name: "Lt. Vasquez",
    role: "Co-Founder",
    department: "Administration",
    avatarUrl: "",
    bio: "Co-founder with 4+ years of roleplay server management experience. Oversees staff operations.",
  },
  {
    id: "s3",
    name: "Officer Nakamura",
    role: "Senior Moderator",
    department: "Los Santos Police Dept.",
    avatarUrl: "",
    bio: "Handles in-game moderation and police department training. Known for fair rulings.",
  },
  {
    id: "s4",
    name: "Chief Morales",
    role: "Department Head",
    department: "Fire & EMS",
    avatarUrl: "",
    bio: "Leads the Fire & EMS division. Conducts weekly training sessions for all medical personnel.",
  },
  {
    id: "s5",
    name: "Deputy Santos",
    role: "Moderator",
    department: "Blaine County Sheriff",
    avatarUrl: "",
    bio: "Manages rural patrol zones and civilian interactions in Blaine County.",
  },
  {
    id: "s6",
    name: "Mayor Thompson",
    role: "Senior Moderator",
    department: "City Government",
    avatarUrl: "",
    bio: "Oversees civilian legislation, business licenses, and city council events.",
  },
];

export const sampleDepartments: Department[] = [
  {
    id: "d1",
    name: "Los Santos Police Department",
    description:
      "The primary law enforcement agency protecting and serving the citizens of Los Santos. Officers patrol the streets, respond to crimes, and uphold the law with professionalism.",
    requirements:
      "Must be 16+, have a working microphone, and pass a written exam.",
    isRecruiting: true,
    badgeColor: "#1d4ed8",
  },
  {
    id: "d2",
    name: "Blaine County Sheriff's Office",
    description:
      "Responsible for law enforcement across the rural areas of Blaine County. Deputies patrol highways, investigate rural crimes, and assist LSPD when needed.",
    requirements: "Must be 15+, completed at least 2 weeks on the server.",
    isRecruiting: true,
    badgeColor: "#7c3aed",
  },
  {
    id: "d3",
    name: "Los Santos Fire & EMS",
    description:
      "First responders to emergencies across San Andreas. Firefighters tackle blazes while EMTs save lives on the front lines. Every second counts in the field.",
    requirements: "No experience needed. Training provided. Must be 14+.",
    isRecruiting: true,
    badgeColor: "#dc2626",
  },
  {
    id: "d4",
    name: "City Government",
    description:
      "Manage the political landscape of Los Santos. Includes Mayor, Council Members, and City Clerks. Host public hearings, pass laws, and manage city budgets.",
    requirements:
      "Application and interview required. Must have 1 month experience.",
    isRecruiting: false,
    badgeColor: "#d97706",
  },
  {
    id: "d5",
    name: "Civilian Division",
    description:
      "The backbone of the city. Civilians run businesses, create stories, and bring life to San Andreas. From restaurant owners to underground factions — the choice is yours.",
    requirements: "Open to all community members. No requirements.",
    isRecruiting: true,
    badgeColor: "#059669",
  },
  {
    id: "d6",
    name: "Criminal Organizations",
    description:
      "Whitelisted criminal factions operating within server lore. Engage in organized crime, territory control, and intricate faction storylines under moderated supervision.",
    requirements: "Whitelist application required. Must have exemplary record.",
    isRecruiting: false,
    badgeColor: "#7f1d1d",
  },
];

const now = Date.now();
export const sampleEvents: Event[] = [
  {
    id: "e1",
    title: "Server Launch Party",
    date: BigInt(now + 3 * 24 * 60 * 60 * 1000),
    description:
      "Celebrate the official launch of Kod4Br Valley Roleplay! Join us for in-game festivities, giveaways, and a city-wide parade. All members welcome.",
    location: "Legion Square, Los Santos",
    eventType: "Community",
  },
  {
    id: "e2",
    title: "LSPD Recruitment Drive",
    date: BigInt(now + 5 * 24 * 60 * 60 * 1000),
    description:
      "The Los Santos Police Department is hosting an open recruitment drive. Meet current officers, tour the precinct, and submit your application on the spot.",
    location: "Mission Row Police Station",
    eventType: "Recruitment",
  },
  {
    id: "e3",
    title: "City Council Open Session",
    date: BigInt(now + 7 * 24 * 60 * 60 * 1000),
    description:
      "Citizens are invited to attend the monthly city council meeting. Raise concerns, propose new laws, and vote on upcoming city-wide legislation.",
    location: "City Hall, Los Santos",
    eventType: "Government",
  },
  {
    id: "e4",
    title: "EMS Training Day",
    date: BigInt(now + 10 * 24 * 60 * 60 * 1000),
    description:
      "Mandatory training session for all EMS personnel. New recruits should attend to receive certifications. Covers triage, trauma response, and communication protocols.",
    location: "Central Medical Center",
    eventType: "Training",
  },
  {
    id: "e5",
    title: "Street Racing Championship",
    date: BigInt(now + 14 * 24 * 60 * 60 * 1000),
    description:
      "The Underground Racing League presents the Season 3 Championship. Register your vehicle and compete for the title of Valley Racing Champion.",
    location: "Los Santos Freeway, South",
    eventType: "Community",
  },
];

export const sampleRules: Rule[] = [
  {
    title: "Respect All Members",
    description:
      "Treat every player with respect both in-game and on all community platforms. Harassment, hate speech, discrimination, or targeted toxicity of any kind will result in immediate removal.",
  },
  {
    title: "Roleplay at All Times",
    description:
      "While connected to the server you must remain in character. Out-of-character (OOC) communication should only occur in designated OOC channels. Breaking character disrupts the immersion for everyone.",
  },
  {
    title: "No Random Deathmatch (RDM)",
    description:
      "Killing or harming another player without a valid roleplay reason is strictly prohibited. You must have an in-character motivation backed by prior roleplay context.",
  },
  {
    title: "No Vehicle Deathmatch (VDM)",
    description:
      "Using vehicles as weapons to kill or injure players without roleplay justification is forbidden. Vehicles are transportation — not weapons of mass destruction.",
  },
  {
    title: "Value Your Life",
    description:
      "Your character must act as if their life has value. Do not perform suicidal actions, ignore legitimate threats, or disregard your character's wellbeing in unrealistic ways.",
  },
  {
    title: "No Metagaming",
    description:
      "Using information obtained outside of roleplay to influence in-character decisions is not allowed. What happens on Discord stays on Discord unless your character learned it in-game.",
  },
  {
    title: "No Power Gaming",
    description:
      "Do not force actions on other players without consent or perform actions your character could not realistically accomplish. Roleplay is collaborative storytelling.",
  },
  {
    title: "Follow Staff Instructions",
    description:
      "Staff members have final authority in all disputes. If asked to attend a staff sit, comply immediately. Appeals may be submitted through the proper channels afterward.",
  },
  {
    title: "No Cheating or Exploiting",
    description:
      "Use of hacks, mods, scripts, or any form of cheating is a permanent ban offense. Exploiting game bugs is also prohibited — report them to staff instead.",
  },
  {
    title: "New Life Rule (NLR)",
    description:
      "After your character dies, you forget all events leading to that death. Do not return to the same area for at least 15 minutes and do not seek revenge for your death.",
  },
];
