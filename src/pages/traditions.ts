import { notion, delay, log } from "../client.js";

export async function createTraditionsPage(parentPageId: string): Promise<string> {
  log("Creating Traditions & Rituals page...");

  const response = await notion.pages.create({
    parent: { page_id: parentPageId },
    icon: { type: "emoji", emoji: "\ud83c\udf89" },
    properties: {
      title: {
        title: [{ type: "text", text: { content: "Traditions & Rituals" } }],
      },
    },
    children: [
      {
        object: "block",
        type: "callout",
        callout: {
          icon: { type: "emoji", emoji: "\u2728" },
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "These are the relational glue \u2014 the \"feel\" your kids remember decades later. Protect and celebrate them.",
              },
            },
          ],
          color: "yellow_background",
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Birthday Adventures
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udf82 Birthday Adventure Planner" } },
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
                  "Plan unique birthday experiences for each family member. Focus on presence and adventure over gifts.",
              },
            },
          ],
        },
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [{ type: "text", text: { content: "Plan next birthday adventure" } }],
          checked: false,
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Seasonal Rituals
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udf42 Seasonal Rituals Checklist" } },
          ],
        },
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [{ type: "text", text: { content: "First fire night (fall)" } }],
          checked: false,
        },
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [{ type: "text", text: { content: "Summer kickoff celebration" } }],
          checked: false,
        },
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [{ type: "text", text: { content: "Annual vision dinner (New Year's)" } }],
          checked: false,
        },
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [{ type: "text", text: { content: "Spring garden opening day" } }],
          checked: false,
        },
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [{ type: "text", text: { content: "Christmas / holiday traditions" } }],
          checked: false,
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Family Slow-Travel
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\u2708\ufe0f Family Slow-Travel Map" } },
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
                  "Track family trips, dream destinations, and travel memories. Focus on slow, intentional travel.",
              },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Yearly Family Summit
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udcca Yearly Family Summit" } },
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
                  "Annual review of family values, memories, and intentions for the coming year. Schedule in January.",
              },
            },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Review vivid vision together" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Celebrate wins from the past year" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Set top 3 family priorities for the new year" } }],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Family Agreements
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83e\udd1d Family Agreements & Values" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Respect, responsibility, and play" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Effort over outcome, love over performance" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Fighting fair \u2014 conflict resolution as a skill" } }],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Spiritual & Sacred Life
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udcd6 Spiritual & Sacred Life" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Family prayer rhythm (dinner, bedtime, gratitude walks)" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Sabbath-style rest days / digital breaks" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Service/giving calendar" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Kids' spiritual exploration journal" } }],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Conflict Repair
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udee1\ufe0f Resilience & Conflict Repair" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Post-conflict debrief process" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Repair rituals \u2014 for you and the kids" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Conflict triggers tracker (revisit patterns monthly)" } }],
        },
      },
    ],
  });

  await delay();
  log("Traditions & Rituals page created", response.id);
  return response.id;
}
