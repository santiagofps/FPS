import { notion, delay, log } from "../client.js";
import {
  DEPARTMENT_NAMES,
  AREA_NAMES,
  PROJECT_STATUS_OPTIONS,
  PRIORITY_OPTIONS,
} from "../types.js";

export async function createProjectsDatabase(
  parentPageId: string,
  tasksDbId: string
): Promise<string> {
  log("Creating Projects database...");

  const response = await notion.databases.create({
    parent: { type: "page_id", page_id: parentPageId },
    icon: { type: "emoji", emoji: "📁" },
    title: [{ type: "text", text: { content: "Projects" } }],
    properties: {
      "Project Name": { title: {} },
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
            { name: "Planning", color: "default" },
            { name: "Active", color: "green" },
            { name: "On Hold", color: "yellow" },
            { name: "Completed", color: "blue" },
          ],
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
      "Start Date": { date: {} },
      "Target End Date": { date: {} },
      Description: { rich_text: {} },
      Tasks: {
        relation: {
          database_id: tasksDbId,
          single_property: {},
        },
      },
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
    },
  });

  await delay();
  log("Projects database created", response.id);
  return response.id;
}
