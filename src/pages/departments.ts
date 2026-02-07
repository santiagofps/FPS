import { notion, delay, log } from "../client.js";
import { DEPARTMENTS, AREAS, type SetupContext } from "../types.js";

export async function buildDepartmentSections(ctx: SetupContext): Promise<void> {
  log("Building department sections on root page...");

  for (const dept of DEPARTMENTS) {
    const deptAreas = AREAS.filter((a) => a.departmentNumber === dept.number);

    const blocks: any[] = [
      // Department heading
      {
        object: "block",
        type: "heading_1",
        heading_1: {
          rich_text: [
            {
              type: "text",
              text: { content: `${dept.emoji} ${dept.name}` },
            },
          ],
        },
      },
      // Department purpose callout
      {
        object: "block",
        type: "callout",
        callout: {
          icon: { type: "emoji", emoji: dept.emoji as any },
          rich_text: [
            {
              type: "text",
              text: { content: `${dept.purpose}\n\nLeads: ${dept.leads}` },
            },
          ],
          color: dept.number === 1 ? "pink_background" : dept.number === 2 ? "blue_background" : "green_background",
        },
      },
    ];

    // Area links as a bulleted list
    for (const area of deptAreas) {
      blocks.push({
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: {
                content: `${area.emoji} ${area.name}`,
              },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: {
                content: ` \u2014 ${area.lead} (${area.roleTitle})`,
              },
            },
          ],
        },
      });
    }

    blocks.push(
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: {
                content: `\u2191 Use the Tasks database \"By Department\" view to see all ${dept.name} tasks.`,
              },
              annotations: { italic: true, color: "gray" },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} }
    );

    await notion.blocks.children.append({
      block_id: ctx.parentPageId,
      children: blocks,
    });

    log(`  Department section added: ${dept.name}`);
    await delay();
  }

  log("All department sections built");
}
