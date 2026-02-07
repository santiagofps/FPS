import { notion, delay, log } from "../client.js";
import { MOOD_OPTIONS, COFFEE_CHAT_STATUS_OPTIONS } from "../types.js";

export async function createCoffeeChatsDatabase(
  parentPageId: string,
  tasksDbId: string
): Promise<string> {
  log("Creating Coffee Chats database...");

  const response = await notion.databases.create({
    parent: { type: "page_id", page_id: parentPageId },
    icon: { type: "emoji", emoji: "☕" },
    title: [{ type: "text", text: { content: "Coffee Chats" } }],
    properties: {
      Title: { title: {} },
      Date: { date: {} },
      "Transcript Link": { url: {} },
      "Action Items": {
        relation: {
          database_id: tasksDbId,
          single_property: {},
        },
      },
      "Key Decisions": { rich_text: {} },
      "Mood / Vibe": {
        select: {
          options: MOOD_OPTIONS.map((name) => ({ name })),
        },
      },
      Status: {
        select: {
          options: [
            { name: "Scheduled", color: "yellow" },
            { name: "Completed", color: "green" },
            { name: "Cancelled", color: "red" },
          ],
        },
      },
    },
  });

  await delay();
  log("Coffee Chats database created", response.id);
  return response.id;
}
