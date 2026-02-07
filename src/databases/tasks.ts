import { notion, delay, log } from "../client.js";
import {
  DEPARTMENT_NAMES,
  AREA_NAMES,
  TASK_STATUS_OPTIONS,
  PRIORITY_OPTIONS,
  FREQUENCY_OPTIONS,
} from "../types.js";

export async function createTasksDatabase(parentPageId: string): Promise<string> {
  log("Creating Tasks database...");

  const response = await notion.databases.create({
    parent: { type: "page_id", page_id: parentPageId },
    icon: { type: "emoji", emoji: "✅" },
    title: [{ type: "text", text: { content: "Tasks" } }],
    properties: {
      Task: { title: {} },
      Owner: {
        select: {
          options: [
            { name: "Santiago", color: "blue" },
            { name: "Deborah", color: "pink" },
            { name: "Shared", color: "green" },
          ],
        },
      },
      Department: {
        select: {
          options: DEPARTMENT_NAMES.map((name) => ({ name })),
        },
      },
      Area: {
        select: {
          options: AREA_NAMES.map((name) => ({ name })),
        },
      },
      Status: {
        select: {
          options: [
            { name: "Not Started", color: "default" },
            { name: "In Progress", color: "yellow" },
            { name: "Done", color: "green" },
          ],
        },
      },
      "Due Date": { date: {} },
      Priority: {
        select: {
          options: [
            { name: "Urgent", color: "red" },
            { name: "High", color: "orange" },
            { name: "Normal", color: "blue" },
            { name: "Low", color: "default" },
          ],
        },
      },
      Notes: { rich_text: {} },
      Recurring: { checkbox: {} },
      Recurrence: {
        select: {
          options: FREQUENCY_OPTIONS.map((name) => ({ name })),
        },
      },
    },
  });

  await delay();
  log("Tasks database created", response.id);
  return response.id;
}

export async function addTaskRelations(
  tasksDbId: string,
  coffeeChatsDbId: string,
  projectsDbId: string
): Promise<void> {
  log("Adding relations to Tasks database...");

  await notion.databases.update({
    database_id: tasksDbId,
    properties: {
      Source: {
        relation: {
          database_id: coffeeChatsDbId,
          single_property: {},
        },
      },
      Project: {
        relation: {
          database_id: projectsDbId,
          single_property: {},
        },
      },
    },
  });

  await delay();
  log("Tasks relations added");
}
