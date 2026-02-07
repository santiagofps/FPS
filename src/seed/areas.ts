import { notion, delay, log } from "../client.js";
import { AREAS } from "../types.js";

export async function seedAreas(areasDbId: string): Promise<Record<string, string>> {
  log("Seeding Areas database with 11 areas...");
  const areaPageIds: Record<string, string> = {};

  for (const area of AREAS) {
    const response = await notion.pages.create({
      parent: { database_id: areasDbId },
      icon: { type: "emoji", emoji: area.emoji as any },
      properties: {
        "Area Name": {
          title: [{ type: "text", text: { content: area.name } }],
        },
        Department: { select: { name: area.departmentName } },
        Lead: { select: { name: area.lead } },
        "Role Title": {
          rich_text: [{ type: "text", text: { content: area.roleTitle } }],
        },
        Mission: {
          rich_text: [{ type: "text", text: { content: area.mission } }],
        },
        Icon: {
          rich_text: [{ type: "text", text: { content: area.emoji } }],
        },
      },
    });

    areaPageIds[area.name] = response.id;
    log(`  Area created: ${area.emoji} ${area.name}`);
    await delay();
  }

  log("All 11 areas seeded");
  return areaPageIds;
}
