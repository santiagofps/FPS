export interface Department {
  name: string;
  number: number;
  emoji: string;
  purpose: string;
  leads: string;
}

export interface Area {
  name: string;
  departmentNumber: number;
  departmentName: string;
  lead: string;
  roleTitle: string;
  mission: string;
  emoji: string;
}

export interface RecurringTaskTemplate {
  name: string;
  frequency: Frequency;
  area: string;
  department: string;
  owner: Owner;
  defaultPriority: Priority;
  dayOfWeek?: string;
  notes?: string;
}

export interface ProjectSeed {
  name: string;
  department: string;
  area: string;
  owner: Owner;
  status: ProjectStatus;
  description?: string;
}

export interface TaskSeed {
  name: string;
  owner: Owner;
  department: string;
  area: string;
  status: TaskStatus;
  priority: Priority;
  notes?: string;
  recurring?: boolean;
  recurrence?: Frequency;
}

export type Owner = "Santiago" | "Deborah" | "Shared";
export type TaskStatus = "Not Started" | "In Progress" | "Done";
export type Priority = "Urgent" | "High" | "Normal" | "Low";
export type ProjectStatus = "Planning" | "Active" | "On Hold" | "Completed";
export type Frequency = "Weekly" | "Bi-Weekly" | "Monthly" | "Quarterly" | "Seasonal" | "Annual";
export type Mood = "Connected" | "Productive" | "Tense" | "Neutral" | "Celebratory";
export type CoffeeChatStatus = "Scheduled" | "Completed" | "Cancelled";

export interface SetupContext {
  parentPageId: string;
  areasDbId: string;
  tasksDbId: string;
  coffeeChatsDbId: string;
  projectsDbId: string;
  recurringDbId: string;
  areaPageIds: Record<string, string>;
  projectPageIds: Record<string, string>;
  departmentSectionIds: Record<string, string>;
}

export const DEPARTMENTS: Department[] = [
  {
    number: 1,
    name: "1 - Family Experience",
    emoji: "💕",
    purpose:
      "The emotional + relational user experience of the home. This is the \"why we do it all\" department. It shapes your connection, the baby's environment, and the feeling of love, safety, and joy in the home.",
    leads: "Deborah (emotional tone) + Santiago (structure & rhythm)",
  },
  {
    number: 2,
    name: "2 - Household Operations",
    emoji: "🏠",
    purpose:
      "The execution engine of the household — the behind-the-scenes systems that keep life flowing. This is where most tension arises when not cleanly divided.",
    leads: "Santiago (system design) + Deborah (execution or co-lead roles)",
  },
  {
    number: 3,
    name: "3 - Admin & Strategy",
    emoji: "📊",
    purpose:
      "The invisible infrastructure that makes life sustainable long-term — money, documents, systems, and future planning.",
    leads: "Santiago",
  },
];

export const AREAS: Area[] = [
  {
    name: "Baby & Family Development",
    departmentNumber: 1,
    departmentName: "1 - Family Experience",
    lead: "Deborah",
    roleTitle: "Director of Parenting Ops",
    mission:
      "Ensure baby-related prep, gear, and rituals feel connective and complete",
    emoji: "🍼",
  },
  {
    name: "Food & Nourishment",
    departmentNumber: 1,
    departmentName: "1 - Family Experience",
    lead: "Santiago",
    roleTitle: "Meal Flow Manager",
    mission:
      "Design + maintain a weekly food rhythm that supports energy and ease",
    emoji: "🍽️",
  },
  {
    name: "Scheduling & Calendar",
    departmentNumber: 1,
    departmentName: "1 - Family Experience",
    lead: "Shared",
    roleTitle: "Logistics Coordinator",
    mission: "Align weekly on appointments, classes, travel, guests",
    emoji: "📅",
  },
  {
    name: "Emotional & Relationship Culture",
    departmentNumber: 1,
    departmentName: "1 - Family Experience",
    lead: "Deborah",
    roleTitle: "Connection Lead",
    mission:
      "Maintain rituals (date nights, check-ins), name emotional gaps",
    emoji: "💞",
  },
  {
    name: "Home Projects & Renovation",
    departmentNumber: 2,
    departmentName: "2 - Household Operations",
    lead: "Santiago",
    roleTitle: "Project Manager",
    mission:
      "Oversee contractors, budgets, and home readiness before birth",
    emoji: "🏗️",
  },
  {
    name: "Household Cleaning & Upkeep",
    departmentNumber: 2,
    departmentName: "2 - Household Operations",
    lead: "Deborah",
    roleTitle: "Zone Stewardship Lead",
    mission:
      "Keep living spaces functional, reset regularly, and shared fairly",
    emoji: "🧹",
  },
  {
    name: "Storage & Supplies",
    departmentNumber: 2,
    departmentName: "2 - Household Operations",
    lead: "TBD",
    roleTitle: "Inventory Manager",
    mission:
      "Own ordering system, restock rhythms, donation/giveaway cycles",
    emoji: "📦",
  },
  {
    name: "Garden/Yard/Exterior",
    departmentNumber: 2,
    departmentName: "2 - Household Operations",
    lead: "Deborah",
    roleTitle: "Grounds Manager",
    mission: "Plan, prep, and protect yard/garden systems",
    emoji: "🌿",
  },
  {
    name: "Car & Property Maintenance",
    departmentNumber: 2,
    departmentName: "2 - Household Operations",
    lead: "Santiago",
    roleTitle: "Asset Maintenance Lead",
    mission:
      "Track oil, tires, repairs, tenant/property items if relevant",
    emoji: "🚗",
  },
  {
    name: "Finance & Admin",
    departmentNumber: 3,
    departmentName: "3 - Admin & Strategy",
    lead: "Santiago",
    roleTitle: "CFO + Paperwork Ops",
    mission:
      "Manage budget, bill pay, trust, Copilot reviews, and estate planning",
    emoji: "💰",
  },
  {
    name: "Systems & Tools",
    departmentNumber: 3,
    departmentName: "3 - Admin & Strategy",
    lead: "Santiago",
    roleTitle: "Chief Systems Architect",
    mission:
      "Build sheets, tracking dashboards, create friction-free workflows",
    emoji: "🔧",
  },
];

export const DEPARTMENT_NAMES = [
  "1 - Family Experience",
  "2 - Household Operations",
  "3 - Admin & Strategy",
] as const;

export const AREA_NAMES = AREAS.map((a) => a.name);

export const OWNER_OPTIONS = ["Santiago", "Deborah", "Shared", "TBD"] as const;
export const TASK_STATUS_OPTIONS = ["Not Started", "In Progress", "Done"] as const;
export const PRIORITY_OPTIONS = ["Urgent", "High", "Normal", "Low"] as const;
export const PROJECT_STATUS_OPTIONS = ["Planning", "Active", "On Hold", "Completed"] as const;
export const FREQUENCY_OPTIONS = ["Weekly", "Bi-Weekly", "Monthly", "Quarterly", "Seasonal", "Annual"] as const;
export const MOOD_OPTIONS = ["Connected", "Productive", "Tense", "Neutral", "Celebratory"] as const;
export const COFFEE_CHAT_STATUS_OPTIONS = ["Scheduled", "Completed", "Cancelled"] as const;
export const DAY_OF_WEEK_OPTIONS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
