import { notion, delay, log } from "../client.js";

export async function seedFirstCoffeeChat(coffeeChatsDbId: string): Promise<string> {
  log("Creating first Coffee Chat entry with template...");

  const today = new Date().toISOString().split("T")[0];

  const response = await notion.pages.create({
    parent: { database_id: coffeeChatsDbId },
    icon: { type: "emoji", emoji: "☕" },
    properties: {
      Title: {
        title: [
          { type: "text", text: { content: `Coffee Chat \u2014 ${today}` } },
        ],
      },
      Date: { date: { start: today } },
      Status: { select: { name: "Scheduled" } },
      "Mood / Vibe": { select: { name: "Productive" } },
    },
    children: [
      {
        object: "block",
        type: "heading_1",
        heading_1: {
          rich_text: [
            { type: "text", text: { content: "\u2615 Coffee Chat Agenda" } },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Section 1: Opening Check-In
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "1. Opening Check-In (5 mins)" } },
          ],
        },
      },
      {
        object: "block",
        type: "callout",
        callout: {
          icon: { type: "emoji", emoji: "\ud83d\udcad" },
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "Set the tone. Drop in together before diving into logistics.",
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
              text: {
                content:
                  "How are you feeling today \u2014 physically, emotionally, mentally?",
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
              text: {
                content:
                  "What's one thing you've appreciated about each other this week?",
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
              text: {
                content: "What was your favorite part of this last week?",
              },
            },
          ],
        },
      },

      // Section 2: Relationship Pulse
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: "2. Relationship Pulse (5\u201310 mins)" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "callout",
        callout: {
          icon: { type: "emoji", emoji: "\ud83d\udc9e" },
          rich_text: [
            {
              type: "text",
              text: {
                content: "Tend to the connection before tasking.",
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
              text: {
                content:
                  "Anything feeling off, unspoken, or disconnected between us?",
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
              text: {
                content:
                  "Are we feeling like a team this week? Why or why not?",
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
              text: {
                content:
                  "What could help us feel more emotionally connected?",
              },
            },
          ],
        },
      },

      // Section 3: Life & Logistics
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: "3. Life & Logistics (15\u201320 mins)" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "callout",
        callout: {
          icon: { type: "emoji", emoji: "\ud83d\udccb" },
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "Review key categories. For each: What's complete? What's next? Who's owning what?",
              },
            },
          ],
        },
      },
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udf7c Baby Prep / Family" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: " " } }],
        },
      },
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udf7d\ufe0f Food System" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: " " } }],
        },
      },
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udfe0 Home Projects" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: " " } }],
        },
      },
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udcc5 Calendar / Guests" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: " " } }],
        },
      },
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83e\uddfe Finances / Admin" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: " " } }],
        },
      },
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udfe1 Property Portfolio" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: " " } }],
        },
      },

      // Section 4: Improvements & Feedback
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: {
                content: "4. Improvements + Feedback Loop (5 mins)",
              },
            },
          ],
        },
      },
      {
        object: "block",
        type: "callout",
        callout: {
          icon: { type: "emoji", emoji: "\ud83d\udd27" },
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "Strengthen systems & prevent resentment.",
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
              text: {
                content:
                  "Where did we each feel overloaded this week?",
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
              text: {
                content:
                  "What's one system that could use improvement or more clarity?",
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
              text: {
                content:
                  "Are there unspoken expectations we can clear up?",
              },
            },
          ],
        },
      },

      // Section 5: Connection Ritual
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            {
              type: "text",
              text: { content: "5. Connection Ritual (2\u20135 mins)" },
            },
          ],
        },
      },
      {
        object: "block",
        type: "callout",
        callout: {
          icon: { type: "emoji", emoji: "\u2764\ufe0f" },
          rich_text: [
            {
              type: "text",
              text: {
                content: "End with warmth, not just action items.",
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
              text: {
                content:
                  "What's one way we can connect more this week?",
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
              text: {
                content:
                  "Schedule a shared ritual: ___________________",
              },
            },
          ],
        },
      },

      // Divider before action items
      { object: "block", type: "divider", divider: {} },

      // Action Items Recap
      {
        object: "block",
        type: "heading_2",
        heading_2: {
          rich_text: [
            { type: "text", text: { content: "\u2705 Action Items Recap" } },
          ],
        },
      },
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "Santiago:" },
              annotations: { bold: true },
            },
          ],
        },
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [{ type: "text", text: { content: " " } }],
          checked: false,
        },
      },
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "Deborah:" },
              annotations: { bold: true },
            },
          ],
        },
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [{ type: "text", text: { content: " " } }],
          checked: false,
        },
      },
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            {
              type: "text",
              text: { content: "Shared:" },
              annotations: { bold: true },
            },
          ],
        },
      },
      {
        object: "block",
        type: "to_do",
        to_do: {
          rich_text: [{ type: "text", text: { content: " " } }],
          checked: false,
        },
      },
    ],
  });

  await delay();
  log("First Coffee Chat created", response.id);
  return response.id;
}
