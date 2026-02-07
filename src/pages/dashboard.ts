import { notion, delay, log } from "../client.js";
import type { SetupContext } from "../types.js";

export async function buildDashboard(ctx: SetupContext): Promise<void> {
  log("Building dashboard on root page...");

  const calendarSantiagoUrl = process.env.GOOGLE_CALENDAR_SANTIAGO_URL || "";
  const calendarDeborahUrl = process.env.GOOGLE_CALENDAR_DEBORAH_URL || "";

  const blocks: any[] = [
    // Header callout
    {
      object: "block",
      type: "callout",
      callout: {
        icon: { type: "emoji", emoji: "\ud83c\udfe0" },
        rich_text: [
          {
            type: "text",
            text: {
              content:
                "Welcome to the Martinez Household Operating System. Built on love, run with intention. Review together during weekly Coffee Chats.",
            },
            annotations: { italic: true },
          },
        ],
        color: "blue_background",
      },
    },
    { object: "block", type: "divider", divider: {} },

    // Quick Navigation
    {
      object: "block",
      type: "heading_2",
      heading_2: {
        rich_text: [
          { type: "text", text: { content: "\ud83d\ude80 Quick Navigation" } },
        ],
      },
    },
    {
      object: "block",
      type: "column_list",
      column_list: {
        children: [
          {
            object: "block",
            type: "column",
            column: {
              children: [
                {
                  object: "block",
                  type: "link_to_page",
                  link_to_page: { database_id: ctx.coffeeChatsDbId },
                },
                {
                  object: "block",
                  type: "link_to_page",
                  link_to_page: { database_id: ctx.tasksDbId },
                },
              ],
            },
          },
          {
            object: "block",
            type: "column",
            column: {
              children: [
                {
                  object: "block",
                  type: "link_to_page",
                  link_to_page: { database_id: ctx.projectsDbId },
                },
                {
                  object: "block",
                  type: "link_to_page",
                  link_to_page: { database_id: ctx.recurringDbId },
                },
              ],
            },
          },
        ],
      },
    },
    { object: "block", type: "divider", divider: {} },

    // Calendar Section
    {
      object: "block",
      type: "heading_2",
      heading_2: {
        rich_text: [
          { type: "text", text: { content: "\ud83d\udcc5 Our Calendars" } },
        ],
      },
    },
  ];

  // Add calendar embeds or placeholder instructions
  if (calendarSantiagoUrl || calendarDeborahUrl) {
    if (calendarSantiagoUrl) {
      blocks.push({
        object: "block",
        type: "embed",
        embed: { url: calendarSantiagoUrl },
      });
    }
    if (calendarDeborahUrl) {
      blocks.push({
        object: "block",
        type: { url: calendarDeborahUrl },
      });
    }
  } else {
    blocks.push({
      object: "block",
      type: "callout",
      callout: {
        icon: { type: "emoji", emoji: "\u2139\ufe0f" },
        rich_text: [
          {
            type: "text",
            text: {
              content:
                "To embed your Google Calendars here:\n1. Open Google Calendar > Settings > your calendar > \"Integrate calendar\"\n2. Copy the public URL\n3. Replace this callout with an /embed block and paste the URL\n4. Repeat for Deborah's calendar",
            },
          },
        ],
        color: "yellow_background",
      },
    });
  }

  blocks.push(
    { object: "block", type: "divider", divider: {} },

    // This Week's Focus
    {
      object: "block",
      type: "heading_2",
      heading_2: {
        rich_text: [
          {
            type: "text",
            text: { content: "\ud83c\udfaf This Week's Focus" },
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
                "Open the Tasks database above and use the \"This Week\" view to see what's due this week.",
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

  await delay();
  log("Dashboard built on root page");
}
