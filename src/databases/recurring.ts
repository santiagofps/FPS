import { notion, delay, log } from "../client.js";
import {
  DEPARTMENT_NAMES,
  AREA_NAMES,
  FREQUENCY_OPTIONS,
  PRIORITY_OPTIONS,
  DAY_OF_WEEK_OPTIONS,
} from "../types.js";

export async function createRecurringTasksDatabase(
  parentPageId: string
): Promise<string> {
  log("Creating Recurring Tasks database...");

  const response = await notion.databases.create({
    parent: { type: "page_id", page_id: parentPageId },
    icon: { type: "emoji", emoji: "🔄" },
    title: [{ type: "text", text: { content: "Recurring Tasks" } }],
    properties: {
      "Task Name": { title: {} },
      Frequency: {
        select: {
          options: FREQUENCY_OPTIONS.map((name) => ({ name })),
        },
      },
      Area: {
        select: {
          options: AREA_NAMES.map((name) => ({ name })),
        },
      },
      Department: {
        select: {
          options: DEPARTMENT_NAMES.map((name) => ({ name })),
        },
      },
      Owner: {
        select: {
          options: [
            { name: "Santiago", color: "blue" },
            { name: "Deborah", color: "pink" },
            { name: "Shared", color: "green" },
          ],
        },
      },
      "Default Priority": {
        select: {
          options: [
            { name: "Urgent", color: "red" },
            { name: "High", color: "orange" },
            { name: "Normal", color: "blue" },
            { name: "Low", color: "default" },
          ],
        },
      },
      "Day of Week": {
        select: {
          options: DAY_OF_WEEK_OPTIONS.map((name) => ({ name })),
        },
      },
      Notes: { rich_text: {} },
    },
  });

  await delay();
  log("Recurring Tasks database created", response.id);
  return response.id;
}
