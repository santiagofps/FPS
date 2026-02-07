import { notion, delay, log } from "../client.js";
import type { RecurringTaskTemplate } from "../types.js";

const RECURRING_TASKS: RecurringTaskTemplate[] = [
  {
    name: "Plan weekly meals",
    frequency: "Weekly",
    area: "Food & Nourishment",
    department: "1 - Family Experience",
    owner: "Santiago",
    defaultPriority: "Normal",
    dayOfWeek: "Monday",
    notes: "Design the week's meal flow. Check fridge/pantry inventory, plan simple whole-food meals.",
  },
  {
    name: "Grocery shopping",
    frequency: "Weekly",
    area: "Food & Nourishment",
    department: "1 - Family Experience",
    owner: "Shared",
    defaultPriority: "Normal",
    dayOfWeek: "Monday",
    notes: "Buy groceries based on weekly meal plan.",
  },
  {
    name: "Review weekly calendar",
    frequency: "Weekly",
    area: "Scheduling & Calendar",
    department: "1 - Family Experience",
    owner: "Shared",
    defaultPriority: "High",
    dayOfWeek: "Monday",
    notes: "Align on the week's appointments, classes, travel, guests. Check for conflicts.",
  },
  {
    name: "Coffee Chat",
    frequency: "Weekly",
    area: "Emotional & Relationship Culture",
    department: "1 - Family Experience",
    owner: "Shared",
    defaultPriority: "High",
    dayOfWeek: "Tuesday",
    notes: "Weekly relationship + operations check-in. Use the Coffee Chat agenda template.",
  },
  {
    name: "Review bills & payments",
    frequency: "Monthly",
    area: "Finance & Admin",
    department: "3 - Admin & Strategy",
    owner: "Santiago",
    defaultPriority: "High",
    notes: "Review all bills, make payments, check for unusual charges. First of the month.",
  },
  {
    name: "Copilot budget review",
    frequency: "Bi-Weekly",
    area: "Finance & Admin",
    department: "3 - Admin & Strategy",
    owner: "Santiago",
    defaultPriority: "Normal",
    notes: "Review spending categories, income, and monthly spending patterns in Copilot.",
  },
  {
    name: "Property portfolio review",
    frequency: "Monthly",
    area: "Finance & Admin",
    department: "3 - Admin & Strategy",
    owner: "Santiago",
    defaultPriority: "Normal",
    notes: "Review rental income, expenses, tenant updates, and insurance for all properties.",
  },
  {
    name: "Household supply restock check",
    frequency: "Monthly",
    area: "Storage & Supplies",
    department: "2 - Household Operations",
    owner: "Shared",
    defaultPriority: "Normal",
    notes: "Check inventory of household essentials. Order restocks as needed.",
  },
  {
    name: "Quarterly donation & declutter",
    frequency: "Quarterly",
    area: "Storage & Supplies",
    department: "2 - Household Operations",
    owner: "Shared",
    defaultPriority: "Normal",
    notes: "Go through closets, storage, garage. Donate, discard, or organize items.",
  },
  {
    name: "Car maintenance check",
    frequency: "Quarterly",
    area: "Car & Property Maintenance",
    department: "2 - Household Operations",
    owner: "Santiago",
    defaultPriority: "Normal",
    notes: "Check oil, tires, alignment, fluid levels. Schedule service appointments as needed.",
  },
  {
    name: "Seasonal garden planning",
    frequency: "Seasonal",
    area: "Garden/Yard/Exterior",
    department: "2 - Household Operations",
    owner: "Deborah",
    defaultPriority: "Normal",
    notes: "Plan seasonal planting, garden maintenance, and yard prep.",
  },
  {
    name: "Family vision review",
    frequency: "Annual",
    area: "Systems & Tools",
    department: "3 - Admin & Strategy",
    owner: "Shared",
    defaultPriority: "High",
    notes: "Annual review of the family vivid vision. Reflect on progress, update goals and priorities.",
  },
];

export async function seedRecurringTasks(recurringDbId: string): Promise<void> {
  log("Seeding Recurring Tasks database...");

  for (const task of RECURRING_TASKS) {
    const properties: Record<string, any> = {
      "Task Name": {
        title: [{ type: "text", text: { content: task.name } }],
      },
      Frequency: { select: { name: task.frequency } },
      Area: { select: { name: task.area } },
      Department: { select: { name: task.department } },
      Owner: { select: { name: task.owner } },
      "Default Priority": { select: { name: task.defaultPriority } },
    };

    if (task.dayOfWeek) {
      properties["Day of Week"] = { select: { name: task.dayOfWeek } };
    }

    if (task.notes) {
      properties["Notes"] = {
        rich_text: [{ type: "text", text: { content: task.notes } }],
      };
    }

    await notion.pages.create({
      parent: { database_id: recurringDbId },
      properties,
    });

    log(`  Recurring task created: ${task.name} (${task.frequency})`);
    await delay();
  }

  log("All recurring tasks seeded");
}
