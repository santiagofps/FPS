import { notion, delay, log } from "../client.js";

export async function createResourcesPage(parentPageId: string): Promise<string> {
  log("Creating Links & Resources page...");

  const response = await notion.pages.create({
    parent: { page_id: parentPageId },
    icon: { type: "emoji", emoji: "\ud83d\udcce" },
    properties: {
      title: {
        title: [{ type: "text", text: { content: "Links & Resources" } }],
      },
    },
    children: [
      {
        object: "block",
        type: "callout",
        callout: {
          icon: { type: "emoji", emoji: "\ud83d\udcce" },
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "Central hub for all important links, tools, and reference materials used across the household OS.",
              },
            },
          ],
          color: "gray_background",
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Meeting Notes
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udcd3 Meeting Notes & Transcripts" } },
          ],
        },
      },
      {
        object: "block",
        type: "bookmark",
        bookmark: {
          url: "https://notes.granola.ai",
        },
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: {
                content: "Santiago's Granola Notes \u2014 all coffee chat transcripts are stored here.",
              },
              annotations: { italic: true },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Financial Tools
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udcb3 Financial Tools" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Copilot" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2014 Budget tracking and spending reviews" },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Property Management
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udfe1 Property Management" } },
          ],
        },
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "Add links to property management tools, insurance portals, and contractor contacts here.",
              },
              annotations: { italic: true, color: "gray" },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Contractor & Service Contacts
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udcde Contractor & Service Contacts" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Juan Carlos" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2014 General contractor (renovation, painting)" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Adam" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2014 Electrician" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Pavel" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2014 Renovation contractor" },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Baby & Parenting
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udf7c Baby & Parenting Resources" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Baby List" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2014 Registry app" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Doula services contact info" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Bradley Method class schedule" },
            },
          ],
        },
      },
    ],
  });

  await delay();
  log("Links & Resources page created", response.id);
  return response.id;
}
