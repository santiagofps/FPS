# Martinez Household OS — Implementation Plan

## Overview

This plan builds the entire Notion workspace programmatically using the Notion API via a TypeScript setup script. Each phase is ordered by dependency — databases before pages, schemas before seed data, structure before content.

**Approach:** Test-first. Each module has a corresponding test that validates the Notion API response before moving to the next step.

---

## Phase 0: Project Setup & Configuration (Tasks 1–6)

### Task 1: Initialize Node.js project
- **File:** `package.json`
- **Action:** Create project with dependencies: `@notionhq/client`, `dotenv`, `typescript`, `tsx`
- **Test:** `npm install` completes without errors

### Task 2: Configure TypeScript
- **File:** `tsconfig.json`
- **Action:** Set up strict TypeScript config targeting ES2020, module NodeNext
- **Test:** `npx tsc --noEmit` passes

### Task 3: Create environment configuration
- **File:** `.env.example`, `.env` (gitignored)
- **Action:** Define `NOTION_API_TOKEN` and `NOTION_PARENT_PAGE_ID` variables
- **Test:** Environment variables load correctly with dotenv

### Task 4: Create Notion client module
- **File:** `src/client.ts`
- **Action:** Initialize `@notionhq/client` with auth token from env
- **Test:** Client can call `notion.users.me()` and return valid response

### Task 5: Create shared TypeScript types
- **File:** `src/types.ts`
- **Action:** Define interfaces for Department, Area, Task, CoffeeChat, Project, RecurringTask
- **Test:** TypeScript compiles with no errors

### Task 6: Create main entry point with error handling
- **File:** `src/index.ts`
- **Action:** Orchestration script that calls each setup module in order, with logging and error handling
- **Test:** Script runs and logs "Setup starting..." without crashing

---

## Phase 1: Database Creation (Tasks 7–12)

### Task 7: Create Areas database
- **File:** `src/databases/areas.ts`
- **Action:** Create database with properties: Area Name (title), Department (select), Lead (select), Role Title (rich_text), Mission (rich_text), Icon (rich_text)
- **Select options for Department:** `1 - Family Experience`, `2 - Household Operations`, `3 - Admin & Strategy`
- **Select options for Lead:** `Santiago`, `Deborah`, `Shared`, `TBD`
- **Test:** Database ID returned, properties match schema when queried back
- **Depends on:** Task 6

### Task 8: Create Tasks database (master)
- **File:** `src/databases/tasks.ts`
- **Action:** Create database with all properties from spec section 3.1
- **Properties:** Task (title), Owner (select), Department (select), Area (select), Status (select), Due Date (date), Priority (select), Notes (rich_text), Recurring (checkbox), Recurrence (select), Created (created_time), Last Edited (last_edited_time)
- **Select options per spec**
- **Test:** Database ID returned, all 11+ properties present when queried
- **Depends on:** Task 6

### Task 9: Create Coffee Chats database
- **File:** `src/databases/coffee-chats.ts`
- **Action:** Create database with properties from spec section 3.2
- **Properties:** Title (title), Date (date), Transcript Link (url), Key Decisions (rich_text), Mood/Vibe (select), Status (select)
- **Add relation** to Tasks database for "Action Items"
- **Test:** Database created with relation to Tasks, template added
- **Depends on:** Task 8

### Task 10: Create Projects database
- **File:** `src/databases/projects.ts`
- **Action:** Create database with properties from spec section 3.3
- **Properties:** Project Name (title), Department (select), Area (select), Status (select), Owner (select), Start Date (date), Target End Date (date), Description (rich_text), Priority (select)
- **Add relation** to Tasks database for "Tasks"
- **Test:** Database created with relation to Tasks
- **Depends on:** Task 8

### Task 11: Create Recurring Tasks database
- **File:** `src/databases/recurring.ts`
- **Action:** Create database with properties from spec section 3.5
- **Properties:** Task Name (title), Frequency (select), Area (select), Department (select), Owner (select), Default Priority (select), Day of Week (select), Notes (rich_text)
- **Test:** Database created with all properties
- **Depends on:** Task 6

### Task 12: Add relation from Tasks to Projects and Coffee Chats
- **File:** `src/databases/tasks.ts` (update)
- **Action:** Update Tasks database to add relation properties: Source (→ Coffee Chats), Project (→ Projects)
- **Test:** Relations queryable from Tasks database
- **Depends on:** Tasks 9, 10

---

## Phase 2: Seed Data (Tasks 13–17)

### Task 13: Seed Areas database with 11 areas
- **File:** `src/seed/areas.ts`
- **Action:** Create 11 page entries in Areas database matching spec section 2.3
- **Data:** Each area with Department, Lead, Role Title, Mission, and Icon emoji
- **Test:** 11 entries exist in Areas database, each with correct department assignment

### Task 14: Seed initial Projects
- **File:** `src/seed/projects.ts`
- **Action:** Create 5 initial project entries from spec section 3.3
- **Projects:** Pregnancy & Birth Prep, Debbie's Flower Business, Home Renovation, Estate & Trust Planning, Property Portfolio Mgmt
- **Test:** 5 project entries created with correct statuses

### Task 15: Seed Recurring Tasks templates
- **File:** `src/seed/recurring-tasks.ts`
- **Action:** Create 12 recurring task template entries from spec section 3.5
- **Data:** Weekly meals, groceries, calendar review, coffee chat, bills, budget review, property review, supply restock, quarterly declutter, car maintenance, garden planning, family vision review
- **Test:** 12 entries created with correct frequencies and owners

### Task 16: Create initial sample tasks
- **File:** `src/seed/sample-tasks.ts`
- **Action:** Create a set of starter tasks across departments so the system doesn't feel empty on first use
- **Include:** One task per area minimum, mix of owners and priorities
- **Test:** Tasks appear in filtered views correctly

### Task 17: Create first Coffee Chat entry with template
- **File:** `src/seed/first-coffee-chat.ts`
- **Action:** Create a Coffee Chat page entry with the full agenda template as page content
- **Content:** The complete 5-section agenda from spec section 3.2
- **Test:** Page created with all content blocks, template renders correctly

---

## Phase 3: Root Page — Dashboard (Tasks 18–25)

### Task 18: Create root page header
- **File:** `src/pages/dashboard.ts`
- **Action:** Add to the parent page: title heading, callout with family mission excerpt, divider
- **Test:** Blocks appended to parent page, visible in Notion

### Task 19: Add Google Calendar embed section
- **File:** `src/pages/dashboard.ts` (continued)
- **Action:** Add heading "Calendar" + two embed blocks with placeholder Google Calendar URLs + instructions callout for how to replace with real URLs
- **Test:** Embed blocks created (will show placeholder until real URLs added)

### Task 20: Add "This Week's Focus" linked database view
- **File:** `src/pages/dashboard.ts` (continued)
- **Action:** Add heading + linked view of Tasks database
- **Note:** Notion API supports creating linked database blocks. Filter: Due Date = this week, Status != Done
- **Test:** Linked database block appears on page

### Task 21: Add Department 1 section — Family Experience
- **File:** `src/pages/departments.ts`
- **Action:** Add section with: heading, callout with purpose + leads, linked task view filtered to Dept 1, links to each area page
- **Test:** Section renders with correct content and filtered view

### Task 22: Add Department 2 section — Household Operations
- **File:** `src/pages/departments.ts` (continued)
- **Action:** Same pattern as Task 21 for Department 2
- **Test:** Section renders with 5 area links and filtered task view

### Task 23: Add Department 3 section — Admin & Strategy
- **File:** `src/pages/departments.ts` (continued)
- **Action:** Same pattern as Task 21 for Department 3
- **Test:** Section renders with 2 area links and filtered task view

### Task 24: Add Quick Links section
- **File:** `src/pages/dashboard.ts` (continued)
- **Action:** Add navigation section with links to: Coffee Chats DB, Projects DB, Traditions page, Family Vision page, Links & Resources page
- **Test:** All links point to valid page/database IDs

### Task 25: Add Action Items Recap section
- **File:** `src/pages/dashboard.ts` (continued)
- **Action:** Add a section with three to-do block groups: "Santiago:", "Deborah:", "Shared:" — mirrors the coffee chat action item format for quick daily reference
- **Test:** To-do blocks render on page

---

## Phase 4: Supporting Pages (Tasks 26–33)

### Task 26: Create area sub-pages for Department 1
- **File:** `src/pages/areas.ts`
- **Action:** Create 4 child pages under the Family Experience section: Baby & Family Development, Food & Nourishment, Scheduling & Calendar, Emotional & Relationship Culture
- **Each page contains:** Area header, lead, role title, mission, linked task view filtered to that area, notes section
- **Test:** 4 pages created, each with correct content and task filter

### Task 27: Create area sub-pages for Department 2
- **File:** `src/pages/areas.ts` (continued)
- **Action:** Create 5 child pages: Home Projects & Renovation, Household Cleaning & Upkeep, Storage & Supplies, Garden/Yard/Exterior, Car & Property Maintenance
- **Test:** 5 pages created with correct content

### Task 28: Create area sub-pages for Department 3
- **File:** `src/pages/areas.ts` (continued)
- **Action:** Create 2 child pages: Finance & Admin, Systems & Tools
- **Test:** 2 pages created with correct content

### Task 29: Create Traditions & Rituals page
- **File:** `src/pages/traditions.ts`
- **Action:** Create page with sections: Birthday Adventure Planner, Seasonal Rituals Checklist, Family Slow-Travel Map, Yearly Family Summit, Family Agreements, Spiritual & Sacred Life, Conflict Repair Rituals
- **Test:** Page created with all section headings and placeholder content

### Task 30: Create Family Vision page
- **File:** `src/pages/vision.ts`
- **Action:** Create page containing the full Vivid Vision document from the interview, organized by department
- **Sections:** Family Experience vision, Household Operations vision, Admin & Strategy vision, Parenting values, Education & growth, Resilience & conflict repair, Spiritual life
- **Test:** Page created with full vision content

### Task 31: Create Links & Resources page
- **File:** `src/pages/resources.ts`
- **Action:** Create page with bookmark sections: Granola Notes link, useful tools, reference links
- **Test:** Page created with organized bookmark sections

### Task 32: Add Coffee Chat template to database
- **File:** `src/templates/coffee-chat.ts`
- **Action:** Create a template page in the Coffee Chats database with the full 5-section agenda and action items format
- **Test:** Template appears in Coffee Chats database "New" dropdown

### Task 33: Create "How to Use This System" guide page
- **File:** `src/pages/guide.ts`
- **Action:** Create a simple guide page explaining: weekly coffee chat flow, how to create tasks, how to update statuses, how to use views, how to add Granola links
- **Written for Deborah's comfort level** — simple, friendly language
- **Test:** Page created and linked from root page

---

## Phase 5: Views & Filters (Tasks 34–40)

### Task 34: Configure Tasks "Santiago's Tasks" view
- **Action:** Create or configure table view: Owner = Santiago, Status != Done, sorted by Due Date, grouped by Area
- **Test:** View returns only Santiago's open tasks

### Task 35: Configure Tasks "Deborah's Tasks" view
- **Action:** Create table view: Owner = Deborah, Status != Done, sorted by Due Date, grouped by Area
- **Test:** View returns only Deborah's open tasks

### Task 36: Configure Tasks "This Week" view
- **Action:** Create table view: Due Date within this week, Status != Done, sorted by Due Date, grouped by Owner
- **Test:** View returns only this week's tasks

### Task 37: Configure Tasks "By Department" board view
- **Action:** Create board view grouped by Department, filtered Status != Done, sorted by Priority
- **Test:** Three columns appear (one per department)

### Task 38: Configure Tasks "Calendar" view
- **Action:** Create calendar view using Due Date property
- **Test:** Tasks with dates appear on calendar

### Task 39: Configure Tasks "Completed" archive view
- **Action:** Create table view: Status = Done, sorted by Last Edited desc
- **Test:** Only completed tasks appear

### Task 40: Configure Coffee Chats gallery view
- **Action:** Create gallery view sorted by Date desc
- **Test:** Coffee chat entries display as cards

---

## Phase 6: Content Population (Tasks 41–46)

### Task 41: Populate Traditions & Rituals with starter content
- **Action:** Add specific ritual ideas from the interview: birthday adventures, seasonal checklists, family summit agenda template
- **Test:** Content visible and well-formatted

### Task 42: Populate Family Vision with full vivid vision text
- **Action:** Insert the complete vivid vision content from interview into the vision page, organized by department and area
- **Test:** All vision content present and properly formatted

### Task 43: Create sample weekly recurring tasks for current week
- **Action:** Generate this week's instances of recurring tasks (meal plan, groceries, calendar review, coffee chat)
- **Test:** Tasks appear in "This Week" view

### Task 44: Add department callouts with purpose and leads
- **Action:** Ensure each department section has a styled callout block with purpose statement and lead assignments
- **Test:** Callouts render with correct styling

### Task 45: Add area icons and emoji to all pages
- **Action:** Set appropriate emoji icons on all area pages and database entries for visual navigation
- **Test:** Icons visible in page tree and database views

### Task 46: Add Coffee Chat historical entries
- **Action:** Create entries in Coffee Chats database for the past coffee chats from the interview data (dates, transcript links, key topics)
- **Test:** Historical entries appear in Coffee Chats gallery and table views

---

## Phase 7: Testing & Validation (Tasks 47–52)

### Task 47: End-to-end test — full setup script
- **File:** `src/__tests__/setup.test.ts`
- **Action:** Run complete setup against a test page. Validate: all 5 databases created, all seed data present, all pages created, all relations working
- **Test:** Script completes in < 60 seconds with zero errors

### Task 48: Validate database relations
- **Action:** Query Tasks database and verify: Source relation links to Coffee Chats, Project relation links to Projects. Query Coffee Chats and verify Action Items relation links back to Tasks.
- **Test:** Bi-directional relations work correctly

### Task 49: Validate view filters
- **Action:** Query each view and confirm filters return expected results (Santiago's tasks only show his, This Week only shows current week, etc.)
- **Test:** All 7 task views return correctly filtered data

### Task 50: Validate page structure
- **Action:** Retrieve root page and verify all child blocks exist: header, calendar embeds, linked views, department sections, quick links
- **Test:** Block count matches expected, block types correct

### Task 51: Validate template
- **Action:** Create a new Coffee Chat from the template. Verify the 5-section agenda content is present.
- **Test:** New entry contains all agenda sections

### Task 52: Cleanup test — idempotency check
- **Action:** Run setup script twice. Verify it handles "already exists" gracefully (skips or updates, doesn't duplicate).
- **Test:** Second run completes without errors, no duplicate databases or pages

---

## Phase 8: Documentation & Handoff (Tasks 53–55)

### Task 53: Write setup instructions
- **File:** `README.md` (section within CLAUDE.md or standalone)
- **Action:** Step-by-step guide: create Notion integration, get page ID, set env vars, run script
- **Test:** A new user can follow instructions and set up successfully

### Task 54: Write user guide for Santiago
- **Action:** Expand the "How to Use" page (Task 33) with screenshots/descriptions of: creating a coffee chat, adding tasks, reviewing views, updating statuses
- **Test:** Guide is clear and complete

### Task 55: Final review and cleanup
- **Action:** Review all files, remove dead code, verify TypeScript compiles cleanly, verify all tests pass
- **Test:** `npm run build` and `npm test` both pass with zero warnings
