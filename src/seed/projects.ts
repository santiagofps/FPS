import { notion, delay, log } from "../client.js";
import type { ProjectSeed } from "../types.js";

const INITIAL_PROJECTS: ProjectSeed[] = [
  {
    name: "Pregnancy & Birth Prep",
    department: "1 - Family Experience",
    area: "Baby & Family Development",
    owner: "Shared",
    status: "Active",
    description:
      "Complete all preparation for baby arrival: classes, nursery setup, registry, hospital tour, doula coordination, gear acquisition.",
  },
  {
    name: "Debbie's Flower Business",
    department: "3 - Admin & Strategy",
    area: "Systems & Tools",
    owner: "Deborah",
    status: "Planning",
    description:
      "Launch Deborah's gardening/flower business. Set up systems, branding, and operational foundation.",
  },
  {
    name: "Home Renovation",
    department: "2 - Household Operations",
    area: "Home Projects & Renovation",
    owner: "Santiago",
    status: "Active",
    description:
      "Oversee all home renovation projects: garage, back unit, bathroom addition, mudroom, HVAC upgrade. Coordinate contractors (Juan Carlos, Pavel, Adam).",
  },
  {
    name: "Estate & Trust Planning",
    department: "3 - Admin & Strategy",
    area: "Finance & Admin",
    owner: "Santiago",
    status: "Active",
    description:
      "Manage Deborah Lynn Atwell Trust, estate planning, trust bank account setup, and long-term financial structure.",
  },
  {
    name: "Property Portfolio Management",
    department: "3 - Admin & Strategy",
    area: "Finance & Admin",
    owner: "Santiago",
    status: "Active",
    description:
      "Manage rental properties: 110 Central, 38 Ocean Walk, Kauai property, Frisco Lane. Insurance consolidation, tenant management, income tracking.",
  },
];

export async function seedProjects(
  projectsDbId: string
): Promise<Record<string, string>> {
  log("Seeding Projects database...");
  const projectPageIds: Record<string, string> = {};

  for (const project of INITIAL_PROJECTS) {
    const response = await notion.pages.create({
      parent: { database_id: projectsDbId },
      properties: {
        "Project Name": {
          title: [{ type: "text", text: { content: project.name } }],
        },
        Department: { select: { name: project.department } },
        Area: { select: { name: project.area } },
        Status: { select: { name: project.status } },
        Owner: { select: { name: project.owner } },
        Description: {
          rich_text: [
            { type: "text", text: { content: project.description ?? "" } },
          ],
        },
      },
    });

    projectPageIds[project.name] = response.id;
    log(`  Project created: ${project.name}`);
    await delay();
  }

  log("All projects seeded");
  return projectPageIds;
}
