# Martinez Household Operating System — Project Configuration

## Project Overview

A Notion-based household management system for the Martinez family, built using the Traction/EOS framework. The setup script uses the Notion API to programmatically create the entire workspace: databases, pages, templates, seed data, and views.

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | >= 18.x | Runtime |
| TypeScript | ~5.4 | Type safety |
| @notionhq/client | ^2.2.0 | Notion API SDK |
| dotenv | ^16.4.0 | Environment variable management |
| tsx | ^4.7.0 | TypeScript execution without compilation step |
| vitest | ^1.3.0 | Testing framework |

## Project Structure

```
├── CLAUDE.md                # This file — project configuration
├── spec.md                  # Full system architecture and database schemas
├── prompt_plan.md           # 55-task implementation plan
├── package.json             # Dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── .env.example             # Environment variable template
├── .env                     # Local environment variables (gitignored)
├── .gitignore               # Git ignore rules
└── src/
    ├── index.ts             # Main entry — orchestrates full setup
    ├── client.ts            # Notion API client initialization
    ├── types.ts             # Shared TypeScript interfaces
    ├── databases/
    │   ├── areas.ts         # Areas database creation
    │   ├── tasks.ts         # Tasks (master) database creation
    │   ├── coffee-chats.ts  # Coffee Chats database creation
    │   ├── projects.ts      # Projects database creation
    │   └── recurring.ts     # Recurring Tasks database creation
    ├── pages/
    │   ├── dashboard.ts     # Root page content (header, calendar, views)
    │   ├── departments.ts   # Department sections on root page
    │   ├── areas.ts         # Area sub-pages (11 pages)
    │   ├── traditions.ts    # Traditions & Rituals page
    │   ├── vision.ts        # Family Vision / Vivid Vision page
    │   ├── resources.ts     # Links & Resources page
    │   └── guide.ts         # "How to Use This System" guide page
    ├── seed/
    │   ├── areas.ts         # 11 area entries
    │   ├── projects.ts      # 5 initial project entries
    │   ├── recurring-tasks.ts # 12 recurring task templates
    │   ├── sample-tasks.ts  # Starter tasks per area
    │   └── first-coffee-chat.ts # First coffee chat with template
    └── __tests__/
        └── setup.test.ts    # End-to-end validation tests
```

## Environment Setup

### Prerequisites
1. A Notion account (Santiago already has one)
2. A Notion integration (internal) — create at https://www.notion.so/my-integrations
3. A blank Notion page shared with the integration

### Environment Variables
```bash
NOTION_API_TOKEN=secret_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
NOTION_PARENT_PAGE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

- **NOTION_API_TOKEN:** From your Notion integration settings
- **NOTION_PARENT_PAGE_ID:** The ID of the blank page where the system will be built. Find it in the page URL: `notion.so/Your-Page-{PAGE_ID}`

### First-Time Setup
```bash
npm install
cp .env.example .env
# Edit .env with your Notion credentials
npm run setup
```

## Commands

| Command | Description |
|---------|-------------|
| `npm run setup` | Run the full workspace setup script |
| `npm run build` | Compile TypeScript (type checking) |
| `npm test` | Run validation tests |
| `npm run typecheck` | Type check without emitting |

## Development Guidelines

### Code Style
- Use TypeScript strict mode — no `any` types
- All Notion API calls wrapped in try/catch with descriptive error messages
- Functions are small, single-purpose, and well-named
- Use async/await consistently (no raw promises)

### Notion API Patterns
- Always check for existing resources before creating (idempotent setup)
- Use `notion.pages.create()` for pages and database entries
- Use `notion.databases.create()` for database schemas
- Use `notion.blocks.children.append()` for page content
- Rate limit: Notion API allows 3 requests/second — add delays between bulk operations
- All IDs stored and passed between modules (databases must be created before they can be referenced in relations)

### Error Handling
- Log each step clearly: "Creating Tasks database...", "Done. ID: xxx"
- On failure, log the full error and the step that failed
- Script should be re-runnable (skip already-created items or handle gracefully)

### Testing Strategy
- **Unit tests:** Validate data structures and configurations before API calls
- **Integration tests:** Run against a real Notion test page to validate end-to-end
- **Validation tests:** After setup, query back all databases and pages to verify correctness

### Git Workflow
- Branch: `claude/founder-interview-session-PqB7Y`
- Commit messages: descriptive, prefixed with area (e.g., "feat(databases): create tasks database schema")
- Push to feature branch only

## Key Technical Decisions

| Decision | Choice | Reasoning |
|----------|--------|-----------|
| Platform | Notion (not standalone app) | Santiago uses Notion for work, Debbie is non-technical, zero infrastructure cost |
| Setup method | Notion API script | Reproducible, version-controlled, can be re-run or modified |
| Language | TypeScript | Type safety for complex Notion API property definitions |
| Database architecture | Single Tasks DB with views | Simpler than per-department databases; views handle filtering |
| Calendar | Google Calendar embed | Both users have Google Calendars with shared access; Notion embed is read-only but sufficient |
| Coffee Chat transcripts | Granola AI link | Already using Granola; link stored in Coffee Chat entry, not inline |
| Recurring tasks | Template database + manual creation | Notion API doesn't support native recurring; templates guide weekly task creation |
| Task ownership model | Select property (not People) | Only two users; Select is simpler and works without Notion user accounts |

## Notion API Rate Limits
- 3 requests per second for the average request
- Add 350ms delays between sequential API calls in bulk operations
- Use batch operations where the API supports them

## Deployment Validation
- After running `npm run setup`, open the Notion page and verify:
  - [ ] All 5 databases visible (Tasks, Coffee Chats, Projects, Areas, Recurring Tasks)
  - [ ] 11 area entries populated
  - [ ] 5 project entries populated
  - [ ] 12 recurring task templates populated
  - [ ] Root page has dashboard layout with all sections
  - [ ] Coffee Chat template works (create new entry from template)
  - [ ] Task views filter correctly (Santiago's Tasks, Deborah's Tasks, This Week)
  - [ ] Area sub-pages linked and accessible
  - [ ] Vision and Traditions pages contain content
