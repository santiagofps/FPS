import { notion, delay, log } from "../client.js";

export async function createGuidePage(parentPageId: string): Promise<string> {
  log("Creating How to Use This System guide page...");

  const response = await notion.pages.create({
    parent: { page_id: parentPageId },
    icon: { type: "emoji", emoji: "\ud83d\udcd6" },
    properties: {
      title: {
        title: [
          { type: "text", text: { content: "How to Use This System" } },
        ],
      },
    },
    children: [
      {
        object: "block",
        type: "callout",
        callout: {
          icon: { type: "emoji", emoji: "\ud83d\udc4b" },
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "A quick guide for Santiago and Debbie on how to use the Martinez Household OS every week.",
              },
            },
          ],
          color: "blue_background",
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Weekly Coffee Chat Flow
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: "\u2615 Weekly Coffee Chat (Every Tuesday)" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "numbered_list_item",
        numbered_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Open the " },
            },
            {
              type: "text",
              text: { content: "Coffee Chats" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " database from the Quick Navigation section" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "numbered_list_item",
        numbered_list_item: {
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "Click \"New\" to create a new coffee chat entry \u2014 the template fills in the full agenda automatically",
              },
            },
          ],
        },
      },
      {
        object: "block",
        type: "numbered_list_item",
        numbered_list_item: {
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "Walk through the 5 sections together: Check-In, Relationship Pulse, Life & Logistics, Improvements, Connection Ritual",
              },
            },
          ],
        },
      },
      {
        object: "block",
        type: "numbered_list_item",
        numbered_list_item: {
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "Fill in action items at the bottom \u2014 assign to Santiago, Deborah, or Shared",
              },
            },
          ],
        },
      },
      {
        object: "block",
        type: "numbered_list_item",
        numbered_list_item: {
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "After the chat: Santiago creates tasks in the Tasks database for each action item",
              },
            },
          ],
        },
      },
      {
        object: "block",
        type: "numbered_list_item",
        numbered_list_item: {
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "Paste the Granola transcript link into the \"Transcript Link\" field",
              },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Creating Tasks
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\u2705 Adding a New Task" } },
          ],
        },
      },
      {
        object: "block",
        type: "numbered_list_item",
        numbered_list_item: {
          rich_text: [
            {
              type: "text",
              text: { content: "Open the " },
            },
            {
              type: "text",
              text: { content: "Tasks" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " database" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "numbered_list_item",
        numbered_list_item: {
          rich_text: [
            { type: "text", text: { content: "Click \"New\" and fill in:" } },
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
              text: { content: "Task name (what needs to be done)" },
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
              text: { content: "Owner (Santiago, Deborah, or Shared)" },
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
              text: { content: "Department and Area (where it belongs)" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [
            { type: "text", text: { content: "Due date and priority" } },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Using Views
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: "\ud83d\udc41\ufe0f Using Task Views" },
            },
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
                  "The Tasks database has several views \u2014 switch between them using the tabs at the top:",
              },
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
              text: { content: "All Tasks" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2014 Everything that's not done yet" },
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
              text: { content: "Santiago's Tasks" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2014 Only Santiago's open items" },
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
              text: { content: "Deborah's Tasks" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2014 Only Deborah's open items" },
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
              text: { content: "This Week" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2014 Tasks due this week, grouped by owner" },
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
              text: { content: "By Department" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: {
                content: " \u2014 Board view with columns for each department",
              },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Updating Tasks
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: "\ud83d\udd04 Updating Task Status" },
            },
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
                  "As you work through tasks during the week, update the Status field:",
              },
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
              text: { content: "Not Started" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2192 Haven't touched it yet" },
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
              text: { content: "In Progress" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: { content: " \u2192 Working on it" },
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
              text: { content: "Done" },
              annotations: { bold: true },
            },
            {
              type: "text",
              text: {
                content: " \u2192 Completed! It moves to the Completed view",
              },
            },
          ],
        },
      },
    ],
  });

  await delay();
  log("Guide page created", response.id);
  return response.id;
}
