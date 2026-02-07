import { notion, delay, log } from "../client.js";

export async function createVisionPage(parentPageId: string): Promise<string> {
  log("Creating Family Vision page...");

  const response = await notion.pages.create({
    parent: { page_id: parentPageId },
    icon: { type: "emoji", emoji: "\ud83c\udf1f" },
    properties: {
      title: {
        title: [{ type: "text", text: { content: "Family Vision \u2014 Vivid Vision" } }],
      },
    },
    children: [
      {
        object: "block",
        type: "callout",
        callout: {
          icon: { type: "emoji", emoji: "\ud83c\udf1f" },
          rich_text: [
            {
              type: "text",
              text: {
                content:
                  "Our Personal Vivid Vision \u2014 Everything can be tweaked and changed. This is a living document that guides our household operating system.",
              },
            },
          ],
          color: "purple_background",
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Department 1: Family Experience
      {
        object: "block",
        type: "heading_1",
        heading_1: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udc95 1 \u2014 Family Experience" } },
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
                  "Purpose: The emotional + relational user experience of the home. This is the \"why we do it all\" department. It shapes your connection, the baby's environment, and the feeling of love, safety, and joy in the home.",
              },
              annotations: { italic: true },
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
              text: { content: "Goal: Home feels like a place of bonding, clarity, and deep care" },
              annotations: { bold: true },
            },
          ],
        },
      },
      {
        object: "block",
        type: "paragraph",
        paragraph: {
          rich_text: [
            { type: "text", text: { content: "Leads: Deborah (emotional tone) + Santiago (structure & rhythm)" } },
          ],
        },
      },

      // Baby & Family Development Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udf7c Baby & Family Development" } },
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
                  "Create an environment where our children are safe, seen, and participating in family life with joy and ownership. Children feel deeply loved and included. Parenting is rooted in respect, play, and shared responsibility. Baby prep, gear, and systems are handled with presence \u2014 not panic.",
              },
            },
          ],
        },
      },

      // Food & Nourishment Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udf7d\ufe0f Food & Nourishment" } },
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
                  "Nourish our family with rhythm, celebration, and care. Food is a form of love, health, and daily connection. Simple, whole food meals with space for joy and flexibility. A sustainable weekly food flow that prevents stress. Meals that create moments \u2014 around the table, in the kitchen, or on the road.",
              },
            },
          ],
        },
      },

      // Emotional & Relationship Culture Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udc9e Emotional & Relationship Culture" } },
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
                  "Keep our connection alive, magnetic, and grounded \u2014 even when life is full. Weekly rituals of connection (date nights, check-ins, play). Space for honest tension resolution without shame. Energy polarity that honors our masculine/feminine essence.",
              },
            },
          ],
        },
      },

      // Scheduling & Calendar Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udcc5 Scheduling & Calendar" } },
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
                  "Protect what matters by aligning logistics with presence \u2014 so we live with intention, not default busyness. Stay synced on travel, appointments, visitors, and shared time. Prioritize slow days, connection windows, and prep margins. Use scheduling as a container for the life we want \u2014 not a source of tension.",
              },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Department 2: Household Operations
      {
        object: "block",
        type: "heading_1",
        heading_1: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udfe0 2 \u2014 Household Operations" } },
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
                  "Purpose: The execution engine of the household \u2014 the behind-the-scenes systems that keep life flowing. This is where most tension arises when not cleanly divided.",
              },
              annotations: { italic: true },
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
              text: { content: "Goal: The house runs like a system, not a mental load minefield" },
              annotations: { bold: true },
            },
          ],
        },
      },

      // Home Projects Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udfd7\ufe0f Home Projects & Renovation" } },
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
                  "Shape our home into a peaceful, functional, beauty-infused space that reflects our values and holds our rhythms. Complete key renovations with flow and intention. Prioritize projects that protect peace during parenting seasons.",
              },
            },
          ],
        },
      },

      // Cleaning & Upkeep Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83e\uddf9 Household Cleaning & Upkeep" } },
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
                  "Keep our home clear, clean, and reset \u2014 so it supports energy, creativity, and groundedness. No one feels overburdened or unseen in upkeep. Zones and resets are handled rhythmically and fairly. Kids grow into caretakers of space, not just consumers of it.",
              },
            },
          ],
        },
      },

      // Storage & Supplies Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udce6 Storage & Supplies" } },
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
                  "Maintain a simple, streamlined home with everything in its place \u2014 where space feels peaceful, not cluttered. Inventory systems that prevent the \"where is that thing\" spiral. Quarterly resets, donation cycles, and restock rhythms.",
              },
            },
          ],
        },
      },

      // Car & Property Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\ude97 Car & Property Maintenance" } },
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
                  "Keep physical assets running smoothly so they support life instead of distracting from it. Regular car/home upkeep tracked and delegated. No last-minute breakdowns from preventable issues.",
              },
            },
          ],
        },
      },

      // Garden Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83c\udf3f Garden/Yard/Exterior" } },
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
                  "Foster beauty, connection to nature, and outdoor freedom in our home environment. Yard and garden maintained seasonally with joy. Kids invited into outdoor life \u2014 muddy, playful, and present. Garden supports our food system and connection to creation.",
              },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Department 3: Admin & Strategy
      {
        object: "block",
        type: "heading_1",
        heading_1: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udcca 3 \u2014 Admin & Strategy" } },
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
                  "Purpose: The invisible infrastructure that makes life sustainable long-term \u2014 money, documents, systems, and future planning.",
              },
              annotations: { italic: true },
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
              text: { content: "Goal: Sustainable, trackable, and clear internal systems with zero mental friction" },
              annotations: { bold: true },
            },
          ],
        },
      },

      // Finance & Admin Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udcb0 Finance & Admin" } },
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
                  "Create peace and clarity in our money and systems \u2014 so abundance feels spacious, not stressful. Aligned, simple money rhythms that we both understand. Admin tasks handled consistently so no one person carries the weight. Financial vision that supports freedom, family, and faith-based giving.",
              },
            },
          ],
        },
      },

      // Systems & Tools Vision
      {
        object: "block",
        type: "heading_3",
        heading_3: {
          rich_text: [
            { type: "text", text: { content: "\ud83d\udd27 Systems & Tools" } },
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
                  "Build frictionless household systems that free up mental load, prevent drop-offs, and support clarity. Dashboards, trackers, and check-ins designed for both clarity and usability. Structure without rigidity \u2014 systems that flex but don't fail. Ownership maps that prevent resentment and foster leadership.",
              },
            },
          ],
        },
      },
      { object: "block", type: "divider", divider: {} },

      // Childhood Culture & Education
      {
        object: "block",
        type: "heading_1",
        heading_1: {
          rich_text: [
            { type: "text", text: { content: "\ud83e\udde0 Childhood Culture & Education" } },
          ],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Learning goals per season (for you + kids)" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Books or teachings tied to your values (spirituality, finances, parenting)" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Character-based milestones (resilience, contribution, forgiveness)" } }],
        },
      },
      {
        object: "block",
        type: "bulleted_list_item",
        bulleted_list_item: {
          rich_text: [{ type: "text", text: { content: "Age-appropriate chore/involvement chart" } }],
        },
      },
    ],
  });

  await delay();
  log("Family Vision page created", response.id);
  return response.id;
}
