# Martinez Household Operating System — Technical Specification

## 1. System Overview

### 1.1 Purpose
A Notion-based household management system that applies the Traction/EOS framework to family life. The system organizes the Martinez household into three departments with eleven operational areas, driven by a weekly "Coffee Chat" rhythm between Santiago and Deborah.

### 1.2 Users
| User | Role | Interaction Style |
|------|------|-------------------|
| **Santiago** | System Operator / Chief Architect | Manages all databases, updates tasks, runs coffee chats, maintains dashboards |
| **Deborah** | Consumer / Reviewer | Reviews tasks assigned to her, participates in weekly coffee chats, provides input during reviews |

### 1.3 Platform
- **Primary:** Notion (single page workspace with linked databases)
- **Integration:** Google Calendar (embedded), Granola AI (transcript links)
- **Setup Tool:** Node.js/TypeScript script using Notion API (`@notionhq/client`)

---

## 2. Information Architecture

### 2.1 Organizational Hierarchy

```
Martinez Household OS (Root Page)
├── Dashboard
│   ├── Google Calendar Embed (Santiago + Deborah)
│   ├── This Week's Focus (linked DB view)
│   └── Department Quick Links
│
├── Coffee Chats (Database)
│   └── Each entry uses the Coffee Chat Template
│
├── 1 - Family Experience (Section)
│   ├── Baby & Family Development
│   ├── Food & Nourishment
│   ├── Scheduling & Calendar
│   └── Emotional & Relationship Culture
│
├── 2 - Household Operations (Section)
│   ├── Home Projects & Renovation
│   ├── Household Cleaning & Upkeep
│   ├── Storage & Supplies
│   ├── Garden/Yard/Exterior
│   └── Car & Property Maintenance
│
├── 3 - Admin & Strategy (Section)
│   ├── Finance & Admin
│   └── Systems & Tools
│
├── Tasks (Master Database)
│   ├── View: Santiago's Tasks
│   ├── View: Deborah's Tasks
│   ├── View: This Week
│   ├── View: By Department (Board)
│   └── View: Calendar
│
├── Projects (Database)
│
├── Traditions & Rituals (Page)
│
├── Family Vision (Page)
│   └── Vivid Vision Document
│
└── Links & Resources (Page)
```

### 2.2 Department Structure

| # | Department | Purpose | Leads |
|---|-----------|---------|-------|
| 1 | Family Experience | The emotional + relational experience of the home — the "why we do it all" | Deborah (emotional tone) + Santiago (structure) |
| 2 | Household Operations | The execution engine — behind-the-scenes systems that keep life flowing | Santiago (system design) + Deborah (execution) |
| 3 | Admin & Strategy | The invisible infrastructure — money, documents, systems, future planning | Santiago |

### 2.3 Areas by Department

| Area | Dept | Role Title | Lead | Mission |
|------|------|-----------|------|---------|
| Baby & Family Development | 1 - Family Experience | Director of Parenting Ops | Deborah | Ensure baby-related prep, gear, and rituals feel connective and complete |
| Food & Nourishment | 1 - Family Experience | Meal Flow Manager | Santiago (hand off later) | Design + maintain a weekly food rhythm that supports energy and ease |
| Scheduling & Calendar | 1 - Family Experience | Logistics Coordinator | Shared | Align weekly on appointments, classes, travel, guests |
| Emotional & Relationship Culture | 1 - Family Experience | Connection Lead | Deborah (or rotate) | Maintain rituals (date nights, check-ins), name emotional gaps |
| Home Projects & Renovation | 2 - Household Ops | Project Manager | Santiago | Oversee contractors, budgets, and home readiness before birth |
| Household Cleaning & Upkeep | 2 - Household Ops | Zone Stewardship Lead | Deborah (or shared) | Keep living spaces functional, reset regularly, shared fairly |
| Storage & Supplies | 2 - Household Ops | Inventory Manager | TBD | Own ordering system, restock rhythms, donation/giveaway cycles |
| Garden/Yard/Exterior | 2 - Household Ops | Grounds Manager | Deborah (or seasonal) | Plan, prep, and protect yard/garden systems |
| Car & Property Maintenance | 2 - Household Ops | Asset Maintenance Lead | Santiago | Track oil, tires, repairs, tenant/property items |
| Finance & Admin | 3 - Admin & Strategy | CFO + Paperwork Ops | Santiago | Manage budget, bill pay, trust, Copilot reviews, estate planning |
| Systems & Tools | 3 - Admin & Strategy | Chief Systems Architect | Santiago | Build sheets, tracking dashboards, friction-free workflows |

---

## 3. Database Schemas

### 3.1 Tasks Database (Master)

This is the central database. All tasks across all departments live here, with filtered views per department, per owner, and per time frame.

| Property | Type | Options/Config | Required |
|----------|------|---------------|----------|
| Task | Title | — | Yes |
| Owner | Select | `Santiago`, `Deborah`, `Shared` | Yes |
| Department | Select | `1 - Family Experience`, `2 - Household Operations`, `3 - Admin & Strategy` | Yes |
| Area | Select | All 11 areas listed in 2.3 | Yes |
| Status | Select | `Not Started`, `In Progress`, `Done` | Yes |
| Due Date | Date | Supports date + optional time | No |
| Priority | Select | `Urgent`, `High`, `Normal`, `Low` | Yes (default: Normal) |
| Notes | Rich Text | Context, links, phone numbers, etc. | No |
| Source | Relation | Links to Coffee Chats database | No |
| Recurring | Checkbox | Marks task as part of a recurring cycle | No |
| Recurrence | Select | `Weekly`, `Bi-Weekly`, `Monthly`, `Quarterly`, `Seasonal`, `Annual` | No (only if Recurring=true) |
| Project | Relation | Links to Projects database | No |
| Created | Created Time | Auto-generated | Auto |
| Last Edited | Last Edited Time | Auto-generated | Auto |

**Views:**

| View Name | Type | Filter | Sort | Group |
|-----------|------|--------|------|-------|
| All Tasks | Table | Status != Done | Priority desc, Due Date asc | — |
| Santiago's Tasks | Table | Owner = Santiago AND Status != Done | Due Date asc | Area |
| Deborah's Tasks | Table | Owner = Deborah AND Status != Done | Due Date asc | Area |
| This Week | Table | Due Date = this week AND Status != Done | Due Date asc | Owner |
| By Department | Board | Status != Done | Priority desc | Department |
| Calendar View | Calendar | — | — | By Due Date |
| Completed | Table | Status = Done | Last Edited desc | — |

### 3.2 Coffee Chats Database

| Property | Type | Options/Config | Required |
|----------|------|---------------|----------|
| Title | Title | Format: "Coffee Chat — {date}" | Yes |
| Date | Date | Date of the chat | Yes |
| Transcript Link | URL | Granola AI link | No |
| Action Items | Relation | Links to Tasks database (multi) | No |
| Key Decisions | Rich Text | Decisions made during chat | No |
| Mood / Vibe | Select | `Connected`, `Productive`, `Tense`, `Neutral`, `Celebratory` | No |
| Status | Select | `Scheduled`, `Completed`, `Cancelled` | Yes |

**Template — Coffee Chat Agenda:**

```markdown
# ☕ Coffee Chat — [Date]

## 1. Opening Check-In (5 mins)
> Set the tone. Drop in together before diving into logistics.

- How are you feeling today — physically, emotionally, mentally?
- What's one thing you've appreciated about each other this week?
- What was your favorite part of this last week?

## 2. Relationship Pulse (5–10 mins)
> Tend to the connection before tasking.

- Anything feeling off, unspoken, or disconnected between us?
- Are we feeling like a team this week? Why or why not?
- What could help us feel more emotionally connected?

## 3. Life & Logistics (15–20 mins)
> Review key categories.

🍼 **Baby Prep / Family:**
- What's complete?
- What's next?
- Who's owning what?

🍽 **Food System:**
- Meal plan for the week?
- Grocery needs?

🏠 **Home Projects:**
- Updates on active projects
- Contractor follow-ups

📅 **Calendar / Guests:**
- Upcoming events, travel, visitors
- Scheduling conflicts?

🧾 **Finances / Admin:**
- Bills, budget review
- Administrative tasks

🏘 **Property Portfolio:**
- Updates, action items

## 4. Improvements + Feedback Loop (5 mins)
> Strengthen systems & prevent resentment.

- Where did we each feel overloaded this week?
- What's one system that could use improvement or more clarity?
- Are there unspoken expectations we can clear up?

## 5. Connection Ritual (2–5 mins)
> End with warmth, not just action items.

- What's one way we can connect more this week?
- Schedule a shared ritual: ___________________

---

## ✅ Action Items Recap

**Santiago:**
- [ ]

**Deborah:**
- [ ]

**Shared:**
- [ ]
```

**Views:**

| View Name | Type | Filter | Sort |
|-----------|------|--------|------|
| All Chats | Table | — | Date desc |
| Gallery | Gallery | Status = Completed | Date desc |

### 3.3 Projects Database

| Property | Type | Options/Config | Required |
|----------|------|---------------|----------|
| Project Name | Title | — | Yes |
| Department | Select | Same as Tasks | Yes |
| Area | Select | Same as Tasks | Yes |
| Status | Select | `Planning`, `Active`, `On Hold`, `Completed` | Yes |
| Owner | Select | `Santiago`, `Deborah`, `Shared` | Yes |
| Start Date | Date | — | No |
| Target End Date | Date | — | No |
| Description | Rich Text | — | No |
| Tasks | Relation | Links to Tasks database (multi) | No |
| Priority | Select | `Urgent`, `High`, `Normal`, `Low` | No |

**Initial Projects:**

| Project | Department | Area | Owner | Status |
|---------|-----------|------|-------|--------|
| Pregnancy & Birth Prep | 1 - Family Experience | Baby & Family Development | Shared | Active |
| Debbie's Flower Business | 3 - Admin & Strategy | Systems & Tools | Deborah | Planning |
| Home Renovation | 2 - Household Ops | Home Projects & Renovation | Santiago | Active |
| Estate & Trust Planning | 3 - Admin & Strategy | Finance & Admin | Santiago | Active |
| Property Portfolio Mgmt | 3 - Admin & Strategy | Finance & Admin | Santiago | Active |

### 3.4 Areas Database

| Property | Type | Options/Config | Required |
|----------|------|---------------|----------|
| Area Name | Title | — | Yes |
| Department | Select | `1 - Family Experience`, `2 - Household Operations`, `3 - Admin & Strategy` | Yes |
| Lead | Select | `Santiago`, `Deborah`, `Shared`, `TBD` | Yes |
| Role Title | Rich Text | e.g., "Director of Parenting Ops" | No |
| Mission | Rich Text | One-line mission statement | No |
| Tasks | Relation | Links to Tasks database | No |
| Icon | Text | Emoji for the area | No |

### 3.5 Recurring Tasks Template Database

| Property | Type | Options/Config | Required |
|----------|------|---------------|----------|
| Task Name | Title | — | Yes |
| Frequency | Select | `Weekly`, `Bi-Weekly`, `Monthly`, `Quarterly`, `Seasonal`, `Annual` | Yes |
| Area | Select | Same as Tasks | Yes |
| Department | Select | Same as Tasks | Yes |
| Owner | Select | `Santiago`, `Deborah`, `Shared` | Yes |
| Default Priority | Select | `Urgent`, `High`, `Normal`, `Low` | Yes |
| Day of Week | Select | `Monday`–`Sunday` (for weekly tasks) | No |
| Notes | Rich Text | Instructions or context | No |

**Initial Recurring Tasks:**

| Task | Frequency | Area | Owner | Priority | Day |
|------|-----------|------|-------|----------|-----|
| Plan weekly meals | Weekly | Food & Nourishment | Santiago | Normal | Monday |
| Grocery shopping | Weekly | Food & Nourishment | Shared | Normal | Monday |
| Review weekly calendar | Weekly | Scheduling & Calendar | Shared | High | Monday |
| Coffee Chat | Weekly | Emotional & Relationship Culture | Shared | High | Tuesday |
| Review bills & payments | Monthly | Finance & Admin | Santiago | High | 1st |
| Copilot budget review | Bi-Weekly | Finance & Admin | Santiago | Normal | — |
| Property portfolio review | Monthly | Finance & Admin | Santiago | Normal | — |
| Household supply restock check | Monthly | Storage & Supplies | Shared | Normal | — |
| Quarterly donation/declutter | Quarterly | Storage & Supplies | Shared | Normal | — |
| Car maintenance check | Quarterly | Car & Property Maintenance | Santiago | Normal | — |
| Seasonal garden planning | Seasonal | Garden/Yard/Exterior | Deborah | Normal | — |
| Family vision review | Annual | Systems & Tools | Shared | High | January |

---

## 4. Page Content Specifications

### 4.1 Root Page — Martinez Household OS

The root page serves as the **dashboard and navigation hub**. It is a single Notion page containing:

1. **Header Section**
   - Title: "🏠 Martinez Household Operating System"
   - Subtitle/callout: Family mission statement or vivid vision excerpt
   - Quick links to Coffee Chats, Tasks, Calendar

2. **Google Calendar Embed**
   - Two embedded Google Calendars (Santiago + Deborah) displayed inline
   - Implementation: Notion embed blocks with Google Calendar public/shareable URLs

3. **This Week's Focus**
   - Linked view of Tasks database filtered to: Due Date = This Week, Status != Done
   - Sorted by Priority desc, then Due Date asc

4. **Department Sections (3 sections with dividers)**
   Each department section contains:
   - Department header with emoji and name
   - Brief purpose statement
   - Linked view of Tasks database filtered to that department
   - Links to each area page within the department

5. **Quick Links Bar**
   - Coffee Chats database
   - Projects database
   - Traditions & Rituals page
   - Family Vision page
   - Links & Resources page

### 4.2 Department Section Pages

Each of the 3 departments gets a section on the main page (not separate pages) with:
- Callout block with department purpose and leads
- Linked database view of tasks filtered by department
- Inline links to each area

### 4.3 Area Pages

Each of the 11 areas is a sub-page containing:
- Area name, lead, role title, mission statement
- Linked task view filtered to that area
- Area-specific notes and resources
- Related projects (linked DB view)

### 4.4 Traditions & Rituals Page

A dedicated page with sections for:
- Birthday adventure planner
- Seasonal rituals checklist (first fire night, summer kickoff, vision dinner)
- Family slow-travel map
- Yearly family summit (values, memories, intention)
- Family agreements and values
- Spiritual & sacred life rhythms
- Conflict repair rituals

### 4.5 Family Vision Page

Contains the full Vivid Vision document organized by department:
- 1 - Family Experience vision
- 2 - Household Operations vision
- 3 - Admin & Strategy vision
- Childhood culture / parenting values
- Education & growth goals
- Resilience & conflict repair framework
- Spiritual & sacred life

---

## 5. Google Calendar Integration

### 5.1 Approach
Notion supports embedding Google Calendar via the `/embed` block. Each partner's calendar is embedded using their shareable calendar URL.

### 5.2 Setup Steps
1. Santiago opens Google Calendar → Settings → his calendar → "Integrate calendar"
2. Copy the "Public URL to this calendar" or create a shareable link
3. Repeat for Deborah's calendar
4. In Notion, add two `/embed` blocks with these URLs
5. Both calendars display inline on the dashboard

### 5.3 Limitations
- Google Calendar embeds in Notion are **read-only** — events cannot be created from Notion
- New events should be added directly in Google Calendar
- The embed refreshes automatically when the page loads

---

## 6. Coffee Chat Workflow

### 6.1 Weekly Flow

```
Tuesday Morning
    │
    ├── Santiago opens Martinez Household OS in Notion
    ├── Creates new Coffee Chat entry from template
    ├── Reviews "This Week" task view with Debbie
    │
    ├── Walk through Coffee Chat agenda (5 sections)
    │   ├── 1. Opening Check-In
    │   ├── 2. Relationship Pulse
    │   ├── 3. Life & Logistics (review by department)
    │   ├── 4. Improvements & Feedback
    │   └── 5. Connection Ritual
    │
    ├── Capture action items in the Coffee Chat page
    ├── After chat: Santiago creates Task entries from action items
    │   ├── Assigns owner (Santiago / Deborah / Shared)
    │   ├── Sets department + area
    │   ├── Sets priority + due date
    │   └── Links task to this Coffee Chat via Source relation
    │
    └── Paste Granola transcript link into Coffee Chat entry
```

### 6.2 During the Week

```
Santiago (daily or as needed)
    │
    ├── Opens "Santiago's Tasks" view
    ├── Updates statuses (Not Started → In Progress → Done)
    ├── Checks "This Week" view for deadlines
    └── Adds ad-hoc tasks as they come up

Deborah (as needed, managed by Santiago)
    │
    ├── Santiago reviews "Deborah's Tasks" view
    ├── Communicates priorities to Deborah verbally
    └── Updates her task statuses on her behalf
```

---

## 7. Technical Implementation

### 7.1 Setup Script Architecture

The workspace is created programmatically using a Node.js/TypeScript script that calls the Notion API.

```
src/
├── index.ts              # Main entry point — orchestrates setup
├── client.ts             # Notion API client initialization
├── databases/
│   ├── tasks.ts          # Tasks database schema + views
│   ├── coffee-chats.ts   # Coffee Chats database schema + template
│   ├── projects.ts       # Projects database schema
│   ├── areas.ts          # Areas database schema
│   └── recurring.ts      # Recurring Tasks database schema
├── pages/
│   ├── dashboard.ts      # Root page content blocks
│   ├── departments.ts    # Department section content
│   ├── areas.ts          # Area sub-pages
│   ├── traditions.ts     # Traditions & Rituals page
│   ├── vision.ts         # Family Vision page
│   └── resources.ts      # Links & Resources page
├── seed/
│   ├── departments.ts    # Initial department data
│   ├── areas.ts          # Initial area data (11 areas)
│   ├── recurring-tasks.ts # Initial recurring task templates
│   └── projects.ts       # Initial project entries
└── types.ts              # Shared TypeScript interfaces
```

### 7.2 API Requirements

- **Notion Integration Token:** Internal integration with read/write access
- **Parent Page ID:** The blank Notion page that will become the root
- **Permissions:** The integration must be shared with the parent page

### 7.3 Execution Order

1. Initialize Notion client with API token
2. Create Areas database
3. Create Tasks database (with relation to Areas)
4. Create Coffee Chats database (with relation to Tasks)
5. Create Projects database (with relation to Tasks)
6. Create Recurring Tasks database
7. Seed Areas database with 11 area entries
8. Seed Projects database with initial projects
9. Seed Recurring Tasks with initial templates
10. Build root page content (dashboard, embeds, linked views)
11. Create department sections on root page
12. Create area sub-pages
13. Create Traditions & Rituals page
14. Create Family Vision page
15. Create Links & Resources page
16. Create first Coffee Chat entry from template

---

## 8. Security & Privacy

### 8.1 Access Control
- Notion workspace shared only between Santiago and Deborah
- Integration token stored in `.env` file (never committed to git)
- No external data exposure — all data stays within Notion

### 8.2 Sensitive Data
- Financial information (income, expenses, account numbers) should use Notion's native page locking
- Property addresses and tenant information kept in secure pages
- Trust/estate planning documents linked, not stored inline

---

## 9. Scalability & Future Considerations

### 9.1 Near-Term Additions
- Child development milestones tracking (after birth)
- Babysitter/nanny onboarding page (if applicable)
- Debbie's flower business project expansion

### 9.2 Long-Term Evolution
- Additional family members as children grow (age-appropriate task views)
- Seasonal planning automation (recurring seasonal task generation)
- Integration with financial tools (Copilot, budgeting apps) via Notion API
- Potential Notion automations for recurring task creation (Notion native or Zapier/Make)
