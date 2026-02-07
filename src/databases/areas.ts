import { notion, delay, log } from "../client.js";
import {
  DEPARTMENT_NAMES,
  OWNER_OPTIONS,
} from "../types.js";

export async function createAreasDatabase(parentPageId: string): Promise<string> {
  log("Creating Areas database...");

  const response = await notion.databases.create({
    parent: { type: "page_id", page_id: parentPageId },
    icon: { type: "emoji", emoji: "🗂️" },
    title: [{ type: "text", text: { content: "Areas" } }],
    properties: {
      "Area Name": { title: {} },
      Department: {
        select: {
          options: DEPARTMENT_NAMES.map((name) => ({ name })),
        },
      },
      Lead: {
        select: {
          options: OWNER_OPTIONS.map((name) => ({ name })),
        },
      },
      "Role Title": { rich_text: {} },
      Mission: { rich_text: {} },
      Icon: { rich_text: {} },
    },
  });

  await delay();
  log("Areas database created", response.id);
  return response.id;
}
