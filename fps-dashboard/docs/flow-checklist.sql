-- ============================================================
-- FPS DASHBOARD — CANONICAL FLOW CHECKLIST
--
-- This file is the *source of truth* for the FPS operational flow.
-- It is intentionally human-readable and edit-friendly.
--
-- IT IS NOT EXECUTED AGAINST THE DATABASE DIRECTLY.
--
-- The executable seed lives in:
--   lib/seed/flow-steps.ts     ← edit this, then `npm run seed`
--   lib/seed/team-members.ts   ← edit this, then `npm run seed`
--
-- Editing workflow:
--   1. Edit this file (add / remove / reorder steps, change routing).
--   2. Mirror the edits in lib/seed/flow-steps.ts.
--   3. Run `npm run seed` — it is idempotent, no data loss.
--
-- See docs/HOW-TO-EDIT-THE-FLOW.md for the full workflow.
-- ============================================================


-- ============================================================
-- TEAM MEMBERS
-- ============================================================
--   ('tm-01', 'Santi',         'CEO',                      ['Santi','Head of Operations','BOG','Head of S&M']),
--   ('tm-02', 'Jonathan',      'Director of Construction', ['Jonathan','Cons Admin','VCA','VCS']),
--   ('tm-03', 'Rene',          'Field Coordinator',        ['Rene','Cons Runner','BRU','BCL']),
--   ('tm-04', 'Andrea',        'Finance & EA',             ['Andrea','Accounting Clerk','AC']),
--   ('tm-05', 'Jenni',         'Cons Admin Assistant',     ['Jenni','Cons Admin Assistant']),
--   ('tm-06', 'TC',            'Transaction Coordinator',  ['TC','Transaction Coordinator']),
--   ('tm-07', 'Funding Admin', 'Funding Admin',            ['Funding Admin','Head of Funding']);


-- ============================================================
-- PHASE 2: ANALYZE  (6 steps)
-- ============================================================

-- fs-a01  analyze · 02A - InBasket · 1
--   [rule] Add lead to InBasket
--   role: TC · thread: Project · SLA: 4h
--   Add information to GChat S&M Leads Group. Add comp type needed
--   (Level 1/2/3). Add checklist to Sales Weekly Action. Add new lead
--   to New Leads Monitoring Sheet.
--   next → fs-a02

-- fs-a02  analyze · 02B - Prepare Analysis · 2
--   [rule] Level 1 — gauge property
--   role: Follow-up Specialist · thread: Project · SLA: 8h
--   Make folder under Acquisitions > 4 Analyze. Screenshot Zillow value.
--   Pull Google Maps front and back. Download MLS history. Download CRS
--   tax records. Run comparables: MLS Area, MLS Subdivision, CRS Comps.
--   next → fs-a03

-- fs-a03  analyze · 02B - Prepare Analysis · 3
--   [rule] Check comps and run reno number
--   role: Acq Support · thread: Project · SLA: 4h
--   Run renovation estimate. Connect with source. Coordinate walkthrough
--   if possible.
--   next → fs-a04

-- fs-a04  analyze · 02C - Prep for Offer · 4
--   [rule] Level 2 — offer prep
--   role: Follow-up Specialist · thread: Project · SLA: 4h
--   Add PropStream value and save. Update financials: seller closing
--   costs, cash flow. Fill SFH or Multi prep form. Add information
--   to Podio Seller Leads.
--   next → fs-a05

-- fs-a05  analyze · 02C - Prep for Offer · 5
--   [DECISION] Ready to pursue?
--   role: Acq Specialist · thread: Project · SLA: 2h
--   Q: "Is this lead worth scheduling a seller appointment?"
--   YES → fs-a06
--   NO  → (end — archive lead)

-- fs-a06  analyze · 02C - Prep for Offer · 6
--   [rule] Level 3 — schedule appointment
--   role: Follow-up Specialist · thread: Project · SLA: 4h
--   Add appointment to Google Calendar with address and link. Download
--   county outline (Lehigh or Northampton). Confirm appointment with
--   seller. Upload pictures and videos from S&M WhatsApp. Print prep
--   packet: CRS records, Repair Estimate Form, County outline, AOS,
--   Offer Sheet.
--   next → fs-b01


-- ============================================================
-- PHASE 3: BUY  (21 steps)
-- ============================================================

-- 03A: Make Offer

-- fs-b01  buy · 03A - Make Offer · 1
--   [DECISION] Prepare offer options
--   role: Acq Specialist · thread: Project · SLA: 4h
--   Confirm and rerun comparables based on exit strategies. Determine
--   best exit strategy. Work through ideal scenario, 2nd and 3rd
--   options. Fill in Project End Results. Prepare LOI if needed.
--   Record Loom with information.
--   Q: "Are we ready to submit an offer on this property?"
--   YES → fs-b02
--   NO  → (end)

-- fs-b02  buy · 03A - Make Offer · 2
--   [rule] Submit offer + AOS via DocuSign
--   role: TC · thread: Project · SLA: 2h
--   next → fs-b03

-- fs-b03  buy · 03A - Make Offer · 3
--   [rule] Prepare lender opportunity email
--   role: Funding Admin · thread: Finance · SLA: 4h
--   next → fs-b04

-- 03B: Under Contract

-- fs-b04  buy · 03B - Under Contract · 4
--   [DECISION] Offer accepted?
--   role: Acq Specialist · thread: Project · SLA: 1h
--   YES → fs-b05
--   NO  → (end)

-- fs-b05  buy · 03B - Under Contract · 5
--   [agent_trigger] Set up for under contract
--   role: TC · thread: Project · SLA: 4h
--   Add GDrive folders. Add checklists to The Checklist V2. Update
--   status on Podio Sales. Send update to Construction. Notify team.
--   Create GChat Space with threads: PROJECT END RESULTS, LENDER
--   OPPORTUNITY, EMD, PURCHASE CLOSING, UTILITIES. Confirm if vacant
--   or occupied. Move property from Current Deals to Whiteboard on
--   GDrive. RTK documents.
--   next → fs-b06

-- fs-b06  buy · 03B - Under Contract · 6
--   [DECISION] Direct or wholesale?
--   role: TC · thread: Project · SLA: 1h
--   Q: "Is this a direct-to-seller deal (not a wholesale/assignment)?"
--   YES → fs-b07 (direct)
--   NO  → fs-b08 (wholesale)

-- fs-b07  buy · 03B - Under Contract · 7
--   [rule] Under contract — direct to seller
--   role: TC · thread: Project · SLA: 4h
--   next → fs-b09

-- fs-b08  buy · 03B - Under Contract · 8
--   [rule] Under contract — through wholesaler
--   role: TC · thread: Project · SLA: 4h
--   next → fs-b09

-- fs-b09  buy · 03B - Under Contract · 9
--   [rule] Request exhibit to title
--   role: Funding Admin · thread: Finance · SLA: 2h
--   next → fs-b10

-- fs-b10  buy · 03B - Under Contract · 10
--   [DECISION] Confirm funding path
--   role: Funding Admin · thread: Finance · SLA: 2h
--   Q: "Is the loan being prepared by a third party (e.g. Parkland Abstract)?"
--   YES → fs-b11 (third party)
--   NO  → fs-b12 (FPS loan prep)

-- fs-b11  buy · 03B - Under Contract · 11
--   [rule] Third-party loan prep
--   role: Funding Admin · thread: Finance · SLA: 4h
--   next → fs-b13

-- fs-b12  buy · 03B - Under Contract · 12
--   [rule] FPS loan prep
--   role: Funding Admin · thread: Finance · SLA: 8h
--   next → fs-b13

-- 03C: 2 Weeks Before Closing

-- fs-b13  buy · 03C - 2 Weeks Before Closing · 13
--   [rule] Insurance quote — accept and confirm
--   role: Accounting Clerk · thread: Finance · SLA: 4h
--   next → fs-b14

-- fs-b14  buy · 03C - 2 Weeks Before Closing · 14
--   [rule] Get loan agreement signed
--   role: Funding Admin · thread: Finance · SLA: 24h
--   next → fs-b15

-- 03D: Week Before Closing

-- fs-b15  buy · 03D - Week Before Closing · 15
--   [rule] Prep for closing
--   role: TC · thread: Project · SLA: 4h
--   next → fs-b16

-- fs-b16  buy · 03D - Week Before Closing · 16
--   [rule] Reconnect utilities at closing
--   role: Cons Runner · thread: Construction · SLA: 4h
--   next → fs-b17

-- fs-b17  buy · 03D - Week Before Closing · 17
--   [rule] Finance setup before closing
--   role: Funding Admin · thread: Finance · SLA: 4h
--   next → fs-b18

-- 03E: After Closing

-- fs-b18  buy · 03E - After Closing · 18
--   [rule] Post-closing admin
--   role: TC · thread: Project · SLA: 8h
--   next → fs-b19

-- fs-b19  buy · 03E - After Closing · 19
--   [rule] QuickBooks setup + HUD
--   role: Accounting Clerk · thread: Finance · SLA: 4h
--   next → fs-b20

-- fs-b20  buy · 03E - After Closing · 20
--   [rule] Send closing congratulations to lender
--   role: Funding Admin · thread: Finance · SLA: 2h
--   next → fs-b21

-- fs-b21  buy · 03E - After Closing · 21
--   [DECISION] Flip or hold?
--   role: Santi · thread: Project · SLA: 24h
--   Q: "Is this property going to be renovated and sold (Fix)?"
--   YES → fs-x01 (Fix → Sell)
--   NO  → fs-e01 (direct to Sell)  -- adjust if 'hold as rental' → rent


-- ============================================================
-- PHASE 4: FIX  (29 steps)
-- ============================================================

-- 03F: Before Construction

-- fs-x01  fix · 03F - Before Construction · 1
--   [DECISION] Decision making — scope and exit
--   role: Santi · thread: Construction · SLA: 8h
--   Q: "Has the scope of work and exit strategy been finalized?"
--   YES → fs-x02
--   NO  → (end — revise)

-- fs-x02  fix · 03F - Before Construction · 2
--   [rule] First property inspection
--   role: TC · thread: Construction · SLA: 4h
--   next → fs-x03

-- fs-x03  fix · 03F - Before Construction · 3
--   [rule] Set up project in Podio
--   role: Cons Admin Assistant · thread: Construction · SLA: 8h
--   next → fs-x04

-- 1B: Admin PreConstruction

-- fs-x04  fix · 1B - Admin PreConstruction · 4
--   [rule] Plan and design
--   role: Cons Admin · thread: Construction · SLA: 8h
--   next → fs-x05

-- fs-x05  fix · 1B - Admin PreConstruction · 5
--   [DECISION] Permits needed?
--   role: Cons Admin · thread: Construction · SLA: 2h
--   Q: "Are permits required for this scope of work?"
--   YES → fs-x06
--   NO  → fs-x07

-- fs-x06  fix · 1B - Admin PreConstruction · 6
--   [rule] Apply and track permits
--   role: Cons Admin · thread: Construction · SLA: 24h
--   next → fs-x07

-- fs-x07  fix · 1B - Admin PreConstruction · 7
--   [rule] SOW finalization
--   role: Cons Admin · thread: Construction · SLA: 8h
--   next → fs-x08

-- fs-x08  fix · 1B - Admin PreConstruction · 8
--   [DECISION] Bidding
--   role: Cons Lead · thread: Construction · SLA: 48h
--   Q: "Have all contractors been selected and SOW finalized?"
--   YES → fs-x09
--   NO  → (end — continue bidding)

-- fs-x09  fix · 1B - Admin PreConstruction · 9
--   [rule] Order materials
--   role: Cons Admin · thread: Construction · SLA: 48h
--   next → fs-x10

-- 2C: Breaking Ground

-- fs-x10  fix · 2C - Breaking Ground · 10
--   [rule] House secured and services started
--   role: Cons Runner · thread: Construction · SLA: 4h
--   next → fs-x11

-- fs-x11  fix · 2C - Breaking Ground · 11
--   [DECISION] GC on site — move project into construction
--   role: Jonathan · thread: Construction · SLA: 2h
--   YES → fs-x12
--   NO  → (end — wait)

-- fs-x12  fix · 2C - Breaking Ground · 12
--   [agent_trigger] Daily site check-in
--   role: Rene · thread: Construction · SLA: 24h
--   next → fs-x13

-- fs-x13  fix · 2C - Breaking Ground · 13
--   [rule] Monitor contractor progress
--   role: Jonathan · thread: Construction · SLA: 24h
--   next → fs-x14

-- fs-x14  fix · 2C - Breaking Ground · 14
--   [rule] Update Podio daily
--   role: Jonathan · thread: Construction · SLA: 24h
--   next → fs-x15

-- fs-x15  fix · 2C - Breaking Ground · 15
--   [rule] Order materials per sourcing protocol
--   role: Cons Admin · thread: Construction · SLA: 8h
--   next → fs-x16

-- 3C: Major Systems

-- fs-x16  fix · 3C - Major Systems · 16
--   [DECISION] Inspections needed?
--   role: Jonathan · thread: Construction · SLA: 2h
--   YES → fs-x17
--   NO  → fs-x19

-- fs-x17  fix · 3C - Major Systems · 17
--   [DECISION] Ready for inspection?
--   role: Jonathan · thread: Construction · SLA: 2h
--   YES → fs-x18
--   NO  → (end — wait)

-- fs-x18  fix · 3C - Major Systems · 18
--   [rule] Schedule inspection
--   role: Cons Admin · thread: Construction · SLA: 4h
--   next → fs-x19

-- fs-x19  fix · 3C - Major Systems · 19
--   [DECISION] Change order needed?
--   role: Jonathan · thread: Construction · SLA: 2h
--   YES → fs-x20
--   NO  → fs-x21

-- fs-x20  fix · 3C - Major Systems · 20
--   [rule] Create and approve change order
--   role: Jonathan · thread: Construction · SLA: 4h
--   next → fs-x21

-- fs-x21  fix · 3C - Major Systems · 21
--   [DECISION] Approve payment milestone
--   role: Jonathan · thread: Construction · SLA: 4h
--   YES → fs-x22
--   NO  → (end — contractor redo)

-- 4D: Unfinished Surfaces

-- fs-x22  fix · 4D - Unfinished Surfaces · 22
--   [agent_trigger] Budget alert check
--   role: Construction Ops Agent · thread: Finance · SLA: 1h
--   Auto-monitor: 80% alert → Jonathan, 95% → Santi, 100% blocks tasks.
--   next → fs-x23

-- 5D: Finished Surfaces

-- fs-x23  fix · 5D - Finished Surfaces · 23
--   [DECISION] Rehab complete?
--   role: Jonathan · thread: Construction · SLA: 2h
--   YES → fs-x24
--   NO  → (end — continue work)

-- Stage C: Close Out

-- fs-x24  fix · Stage C - Close Out · 24
--   [rule] Final cleaning and listing ready
--   role: Cons Admin · thread: Construction · SLA: 8h
--   next → fs-x25

-- fs-x25  fix · Stage C - Close Out · 25
--   [DECISION] CO inspection required?
--   role: Cons Admin · thread: Construction · SLA: 2h
--   YES → fs-x26
--   NO  → fs-x27

-- fs-x26  fix · Stage C - Close Out · 26
--   [rule] Schedule CO inspection
--   role: Cons Admin · thread: Construction · SLA: 4h
--   next → fs-x27

-- fs-x27  fix · Stage C - Close Out · 27
--   [DECISION] Punch walkthrough
--   role: Jonathan · thread: Construction · SLA: 4h
--   YES → fs-x28
--   NO  → (end — fix outstanding)

-- fs-x28  fix · Stage C - Close Out · 28
--   [rule] Closeout documentation final
--   role: Cons Admin · thread: Construction · SLA: 4h
--   next → fs-x29

-- fs-x29  fix · Stage C - Close Out · 29
--   [agent_trigger] Handoff to Disposition
--   role: Construction Ops Agent · thread: Construction · SLA: 1h
--   next → fs-e01 (Sell)


-- ============================================================
-- PHASE 5: SELL  (17 steps)
-- ============================================================

-- 05A: Prepare to Sell

-- fs-e01  sell · 05A - Prepare to Sell · 1
--   [rule] Re-run comparables
--   role: TC · thread: Project · SLA: 4h
--   next → fs-e02

-- fs-e02  sell · 05A - Prepare to Sell · 2
--   [rule] Listing documents
--   role: TC · thread: Project · SLA: 8h
--   next → fs-e03

-- fs-e03  sell · 05A - Prepare to Sell · 3
--   [rule] Put information on GLVR
--   role: TC · thread: Project · SLA: 4h
--   next → fs-e04

-- fs-e04  sell · 05A - Prepare to Sell · 4
--   [rule] Light staging and lockbox update
--   role: Cons Runner · thread: Construction · SLA: 4h
--   next → fs-e05

-- fs-e05  sell · 05A - Prepare to Sell · 5
--   [DECISION] List price decision
--   role: Santi · thread: Project · SLA: 4h
--   YES → fs-e06
--   NO  → (end — revise)

-- 05B: On Market

-- fs-e06  sell · 05B - On Market Listing · 6
--   [rule] Marketing — on market showings
--   role: TC · thread: Project · SLA: open-ended
--   next → fs-e07

-- 05C: Under Contract (Sale)

-- fs-e07  sell · 05C - Under Contract (Sale) · 7
--   [rule] Offer accepted — change MLS to UC
--   role: TC · thread: Project · SLA: 4h
--   next → fs-e08

-- fs-e08  sell · 05C - Under Contract (Sale) · 8
--   [rule] Notify lender of UC status
--   role: Funding Admin · thread: Finance · SLA: 4h
--   next → fs-e09

-- 05D: 2 Weeks Before Closing

-- fs-e09  sell · 05D - 2 Weeks Before Closing · 9
--   [rule] Prepare cheat sheet and gift for buyer
--   role: TC · thread: Project · SLA: 4h
--   next → fs-e10

-- fs-e10  sell · 05D - 2 Weeks Before Closing · 10
--   [rule] Prepare payoff letter
--   role: Funding Admin · thread: Finance · SLA: 8h
--   next → fs-e11

-- 05E: Week Before Sale

-- fs-e11  sell · 05E - Week Before Sale · 11
--   [rule] Request HUD and prep closing
--   role: TC · thread: Project · SLA: 4h
--   next → fs-e12

-- fs-e12  sell · 05E - Week Before Sale · 12
--   [rule] Final pre-closing property prep
--   role: Cons Admin · thread: Construction · SLA: 8h
--   next → fs-e13

-- fs-e13  sell · 05E - Week Before Sale · 13
--   [rule] Pay all utilities before closing
--   role: Accounting Clerk · thread: Finance · SLA: 4h
--   next → fs-e14

-- fs-e14  sell · 05E - Week Before Sale · 14
--   [rule] Send bank verification to title
--   role: Funding Admin · thread: Finance · SLA: 2h
--   next → fs-e15

-- 05F: After Sale

-- fs-e15  sell · 05F - After Sale · 15
--   [rule] Congratulate lender and close file
--   role: Funding Admin · thread: Finance · SLA: 2h
--   next → fs-e16

-- fs-e16  sell · 05F - After Sale · 16
--   [rule] Update portfolio records
--   role: TC · thread: Project · SLA: 4h
--   next → fs-e17

-- fs-e17  sell · 05F - After Sale · 17
--   [DECISION] Post-deal debrief
--   role: Santi · thread: Project · SLA: 24h
--   Q: "Has the post-deal debrief been completed and documented?"
--   YES → (end)
--   NO  → (end — revisit)


-- ============================================================
-- PHASE 5 (alt): RENT  (5 steps)
-- ============================================================
-- Entered from fs-b21 (Flip or hold?) = NO, if hold as rental.
-- TODO: wire the Flip-or-Rent branch into fs-b21 explicitly.

-- fs-r01  rent · 05A - Prepare to Rent · 1
--   [rule] Prepare to rent
--   role: TC · thread: Project · SLA: 4h
--   next → fs-r02

-- fs-r02  rent · 05B - Listed on Market · 2
--   [rule] List on rental market
--   role: TC · thread: Project · SLA: open-ended
--   next → fs-r03

-- fs-r03  rent · 05C - Applicant to Resident · 3
--   [DECISION] Screen applicant
--   role: TC · thread: Project · SLA: 48h
--   Q: "Has a qualified tenant been selected and approved?"
--   YES → fs-r04
--   NO  → (end)

-- fs-r04  rent · 05D - Resident Onboarding · 4
--   [rule] Resident onboarding
--   role: TC · thread: Project · SLA: 8h
--   next → fs-r05

-- fs-r05  rent · 05E - During Tenancy · 5
--   [rule] Active tenancy monitoring
--   role: Andrea · thread: Project · SLA: open-ended
--   next → (end)


-- ============================================================
-- SUMMARY
--   analyze:  6 steps
--   buy:     21 steps
--   fix:     29 steps
--   sell:    17 steps
--   rent:     5 steps
--   ───────────────
--   total:   78 steps
-- ============================================================
