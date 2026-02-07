import { notion, delay, log } from "../client.js";
import type { TaskSeed } from "../types.js";

const SAMPLE_TASKS: TaskSeed[] = [
  // Department 1 - Family Experience
  {
    name: "Schedule hospital tour",
    owner: "Shared",
    department: "1 - Family Experience",
    area: "Baby & Family Development",
    status: "Not Started",
    priority: "High",
    notes: "Two different weekends available. Confirm dates and register.",
  },
  {
    name: "Complete baby registry",
    owner: "Deborah",
    department: "1 - Family Experience",
    area: "Baby & Family Development",
    status: "In Progress",
    priority: "Normal",
    notes: "Using Baby List app. Bassinet already purchased. Need car seat (must be new).",
  },
  {
    name: "Plan weekly meals",
    owner: "Santiago",
    department: "1 - Family Experience",
    area: "Food & Nourishment",
    status: "Not Started",
    priority: "Normal",
    recurring: true,
    recurrence: "Weekly",
  },
  {
    name: "Review weekly calendar together",
    owner: "Shared",
    department: "1 - Family Experience",
    area: "Scheduling & Calendar",
    status: "Not Started",
    priority: "High",
    recurring: true,
    recurrence: "Weekly",
  },
  {
    name: "Schedule date night this week",
    owner: "Shared",
    department: "1 - Family Experience",
    area: "Emotional & Relationship Culture",
    status: "Not Started",
    priority: "Normal",
    notes: "Options: walk, massage, movie, no-phone dinner.",
  },

  // Department 2 - Household Operations
  {
    name: "Follow up with architect on renovation scope",
    owner: "Santiago",
    department: "2 - Household Operations",
    area: "Home Projects & Renovation",
    status: "Not Started",
    priority: "High",
    notes: "Get cost breakdown and timeline from contractors. Bathroom/ADU decision pending.",
  },
  {
    name: "Weekly house reset",
    owner: "Shared",
    department: "2 - Household Operations",
    area: "Household Cleaning & Upkeep",
    status: "Not Started",
    priority: "Normal",
    recurring: true,
    recurrence: "Weekly",
  },
  {
    name: "Check household supply inventory",
    owner: "Shared",
    department: "2 - Household Operations",
    area: "Storage & Supplies",
    status: "Not Started",
    priority: "Low",
  },
  {
    name: "Spring garden planning",
    owner: "Deborah",
    department: "2 - Household Operations",
    area: "Garden/Yard/Exterior",
    status: "Not Started",
    priority: "Normal",
    notes: "Protect established garden planters. Plan for peaceful spring with new baby.",
  },
  {
    name: "Schedule oil change and tire inspection",
    owner: "Santiago",
    department: "2 - Household Operations",
    area: "Car & Property Maintenance",
    status: "Not Started",
    priority: "High",
    notes: "Oil change overdue. Car shaking between 50-70mph — likely alignment from winter ice.",
  },

  // Department 3 - Admin & Strategy
  {
    name: "Copilot budget review",
    owner: "Santiago",
    department: "3 - Admin & Strategy",
    area: "Finance & Admin",
    status: "Not Started",
    priority: "Normal",
    recurring: true,
    recurrence: "Bi-Weekly",
    notes: "Label transactions, review spending categories, income review.",
  },
  {
    name: "Set up trust bank account",
    owner: "Santiago",
    department: "3 - Admin & Strategy",
    area: "Finance & Admin",
    status: "In Progress",
    priority: "High",
    notes: "Keep getting denied — call bank to clarify required paperwork.",
  },
  {
    name: "Review and optimize household systems",
    owner: "Santiago",
    department: "3 - Admin & Strategy",
    area: "Systems & Tools",
    status: "Not Started",
    priority: "Normal",
    notes: "Build dashboards and trackers for household operations in Notion.",
  },
];

export async function seedSampleTasks(tasksDbId: string): Promise<void> {
  log("Seeding sample tasks...");

  for (const task of SAMPLE_TASKS) {
    const properties: Record<string, any> = {
      Task: {
        title: [{ type: "text", text: { content: task.name } }],
      },
      Owner: { select: { name: task.owner } },
      Department: { select: { name: task.department } },
      Area: { select: { name: task.area } },
      Status: { select: { name: task.status } },
      Priority: { select: { name: task.priority } },
    };

    if (task.notes) {
      properties["Notes"] = {
        rich_text: [{ type: "text", text: { content: task.notes } }],
      };
    }

    if (task.recurring) {
      properties["Recurring"] = { checkbox: true };
    }

    if (task.recurrence) {
      properties["Recurrence"] = { select: { name: task.recurrence } };
    }

    await notion.pages.create({
      parent: { database_id: tasksDbId },
      properties,
    });

    log(`  Task created: ${task.name}`);
    await delay();
  }

  log("All sample tasks seeded");
}
