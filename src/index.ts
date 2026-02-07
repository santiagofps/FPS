import { parentPageId, log, delay } from "./client.js";
import { createAreasDatabase } from "./databases/areas.js";
import { createTasksDatabase, addTaskRelations } from "./databases/tasks.js";
import { createCoffeeChatsDatabase } from "./databases/coffee-chats.js";
import { createProjectsDatabase } from "./databases/projects.js";
import { createRecurringTasksDatabase } from "./databases/recurring.js";
import { seedAreas } from "./seed/areas.js";
import { seedProjects } from "./seed/projects.js";
import { seedRecurringTasks } from "./seed/recurring-tasks.js";
import { seedSampleTasks } from "./seed/sample-tasks.js";
import { seedFirstCoffeeChat } from "./seed/first-coffee-chat.js";
import { buildDashboard } from "./pages/dashboard.js";
import { buildDepartmentSections } from "./pages/departments.js";
import { createTraditionsPage } from "./pages/traditions.js";
import { createVisionPage } from "./pages/vision.js";
import { createResourcesPage } from "./pages/resources.js";
import { createGuidePage } from "./pages/guide.js";
import type { SetupContext } from "./types.js";

async function main(): Promise<void> {
  log("=== Martinez Household OS Setup ===");
  log("Parent page ID", parentPageId);
  console.log("");

  // Phase 1: Create all databases
  log("--- Phase 1: Creating Databases ---");

  const areasDbId = await createAreasDatabase(parentPageId);
  const tasksDbId = await createTasksDatabase(parentPageId);
  const coffeeChatsDbId = await createCoffeeChatsDatabase(parentPageId, tasksDbId);
  const projectsDbId = await createProjectsDatabase(parentPageId, tasksDbId);
  const recurringDbId = await createRecurringTasksDatabase(parentPageId);

  // Add cross-relations to Tasks database
  await addTaskRelations(tasksDbId, coffeeChatsDbId, projectsDbId);

  console.log("");
  log("--- Phase 2: Seeding Data ---");

  const areaPageIds = await seedAreas(areasDbId);
  const projectPageIds = await seedProjects(projectsDbId);
  await seedRecurringTasks(recurringDbId);
  await seedSampleTasks(tasksDbId);
  await seedFirstCoffeeChat(coffeeChatsDbId);

  console.log("");
  log("--- Phase 3: Building Pages ---");

  const ctx: SetupContext = {
    parentPageId,
    areasDbId,
    tasksDbId,
    coffeeChatsDbId,
    projectsDbId,
    recurringDbId,
    areaPageIds,
    projectPageIds,
    departmentSectionIds: {},
  };

  // Build dashboard content on root page
  await buildDashboard(ctx);
  await delay();

  // Build department sections on root page
  await buildDepartmentSections(ctx);
  await delay();

  // Create supporting pages
  await createTraditionsPage(parentPageId);
  await createVisionPage(parentPageId);
  await createResourcesPage(parentPageId);
  await createGuidePage(parentPageId);

  console.log("");
  log("=== Setup Complete! ===");
  console.log("");
  console.log("Your Martinez Household OS is ready. Open your Notion page to see it.");
  console.log("");
  console.log("Database IDs (save these for reference):");
  console.log(`  Areas:          ${areasDbId}`);
  console.log(`  Tasks:          ${tasksDbId}`);
  console.log(`  Coffee Chats:   ${coffeeChatsDbId}`);
  console.log(`  Projects:       ${projectsDbId}`);
  console.log(`  Recurring:      ${recurringDbId}`);
  console.log("");
  console.log("Next steps:");
  console.log("  1. Open your Notion page and review the layout");
  console.log("  2. Add your Google Calendar embed URLs (see instructions on the page)");
  console.log("  3. Customize task views by clicking the view tabs in the Tasks database");
  console.log("  4. Start your first Coffee Chat using the template!");
}

main().catch((error) => {
  console.error("");
  console.error("Setup failed:", error.message);

  if (error.code === "unauthorized") {
    console.error("");
    console.error("Your Notion API token is invalid or the integration doesn't have access.");
    console.error("Make sure you've shared the parent page with your integration.");
  }

  if (error.code === "object_not_found") {
    console.error("");
    console.error("The parent page was not found. Check your NOTION_PARENT_PAGE_ID.");
    console.error("Make sure the page is shared with your Notion integration.");
  }

  process.exit(1);
});
