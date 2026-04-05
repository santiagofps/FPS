/**
 * FPS flow step seed data.
 *
 * Covers all 6 phases (Find, Analyze, Buy, Fix, Sell, Rent) with representative
 * steps drawn from the FPS master checklist. Each phase has multiple stages,
 * and each stage has a sequence of rule/decision steps.
 *
 * This is the source of truth the `npm run seed` script writes to the DB.
 */

import type { GChatThread, TaskType } from '../../types';

export interface SeedFlowStep {
  phase: 'find' | 'analyze' | 'buy' | 'fix' | 'sell' | 'rent';
  stage: string;
  step_number: number;
  title: string;
  description?: string;
  type: TaskType;
  default_role: string;
  decision_question?: string;
  gchat_thread: GChatThread;
  sla_hours?: number;
  // Forward references by (phase, stage, step_number) resolved post-insert:
  next_ref?: string;
  next_if_yes_ref?: string;
  next_if_no_ref?: string;
}

// Helper: reference string "phase:stage:step"
const ref = (p: string, s: string, n: number) => `${p}:${s}:${n}`;

export const FLOW_STEPS: SeedFlowStep[] = [
  // ────────────────────────────────────────────────────────────
  // PHASE 1: FIND — lead sourcing
  // ────────────────────────────────────────────────────────────
  {
    phase: 'find',
    stage: '01A - Lead Intake',
    step_number: 1,
    title: 'Log new lead in CRM',
    type: 'rule',
    default_role: 'TC',
    gchat_thread: 'TC',
    sla_hours: 4,
    next_ref: ref('find', '01A - Lead Intake', 2),
  },
  {
    phase: 'find',
    stage: '01A - Lead Intake',
    step_number: 2,
    title: 'Pull comps and basic property data',
    type: 'rule',
    default_role: 'TC',
    gchat_thread: 'TC',
    sla_hours: 8,
    next_ref: ref('find', '01A - Lead Intake', 3),
  },
  {
    phase: 'find',
    stage: '01A - Lead Intake',
    step_number: 3,
    title: 'Lead meets minimum criteria?',
    type: 'decision',
    default_role: 'TC',
    decision_question: 'Does this lead meet our minimum buy-box criteria?',
    gchat_thread: 'TC',
    next_if_yes_ref: ref('analyze', '02A - Underwriting', 1),
    next_if_no_ref: ref('find', '01B - Archive', 1),
  },
  {
    phase: 'find',
    stage: '01B - Archive',
    step_number: 1,
    title: 'Archive lead with reason',
    type: 'rule',
    default_role: 'TC',
    gchat_thread: 'TC',
  },

  // ────────────────────────────────────────────────────────────
  // PHASE 2: ANALYZE — underwriting
  // ────────────────────────────────────────────────────────────
  {
    phase: 'analyze',
    stage: '02A - Underwriting',
    step_number: 1,
    title: 'Complete underwriting sheet',
    type: 'rule',
    default_role: 'Andrea',
    gchat_thread: 'TC',
    sla_hours: 24,
    next_ref: ref('analyze', '02A - Underwriting', 2),
  },
  {
    phase: 'analyze',
    stage: '02A - Underwriting',
    step_number: 2,
    title: 'Schedule walk-through with Rene',
    type: 'rule',
    default_role: 'Andrea',
    gchat_thread: 'TC',
    sla_hours: 48,
    next_ref: ref('analyze', '02A - Underwriting', 3),
  },
  {
    phase: 'analyze',
    stage: '02A - Underwriting',
    step_number: 3,
    title: 'Field walk-through and repair estimate',
    type: 'rule',
    default_role: 'Rene',
    gchat_thread: 'Construction',
    sla_hours: 72,
    next_ref: ref('analyze', '02A - Underwriting', 4),
  },
  {
    phase: 'analyze',
    stage: '02A - Underwriting',
    step_number: 4,
    title: 'Deal meets ROI threshold?',
    type: 'decision',
    default_role: 'Santi',
    decision_question: 'Does the underwriting show ≥ 20% ROI?',
    gchat_thread: 'Finance',
    next_if_yes_ref: ref('buy', '03A - Offer', 1),
    next_if_no_ref: ref('find', '01B - Archive', 1),
  },

  // ────────────────────────────────────────────────────────────
  // PHASE 3: BUY — offer through closing
  // ────────────────────────────────────────────────────────────
  {
    phase: 'buy',
    stage: '03A - Offer',
    step_number: 1,
    title: 'Submit offer',
    type: 'rule',
    default_role: 'Santi',
    gchat_thread: 'TC',
    sla_hours: 24,
    next_ref: ref('buy', '03A - Offer', 2),
  },
  {
    phase: 'buy',
    stage: '03A - Offer',
    step_number: 2,
    title: 'Offer accepted?',
    type: 'decision',
    default_role: 'Santi',
    decision_question: 'Was the offer accepted?',
    gchat_thread: 'TC',
    next_if_yes_ref: ref('buy', '03B - Under Contract', 1),
    next_if_no_ref: ref('find', '01B - Archive', 1),
  },
  {
    phase: 'buy',
    stage: '03B - Under Contract',
    step_number: 1,
    title: 'Open title and escrow',
    type: 'rule',
    default_role: 'TC',
    gchat_thread: 'TC',
    sla_hours: 24,
    next_ref: ref('buy', '03B - Under Contract', 2),
  },
  {
    phase: 'buy',
    stage: '03B - Under Contract',
    step_number: 2,
    title: 'Order inspection',
    type: 'rule',
    default_role: 'TC',
    gchat_thread: 'Construction',
    sla_hours: 48,
    next_ref: ref('buy', '03B - Under Contract', 3),
  },
  {
    phase: 'buy',
    stage: '03B - Under Contract',
    step_number: 3,
    title: 'Secure funding / proof of funds',
    type: 'rule',
    default_role: 'Funding Admin',
    gchat_thread: 'Finance',
    sla_hours: 72,
    next_ref: ref('buy', '03B - Under Contract', 4),
  },
  {
    phase: 'buy',
    stage: '03B - Under Contract',
    step_number: 4,
    title: 'Finalize scope of work with Rene',
    type: 'rule',
    default_role: 'Jonathan',
    gchat_thread: 'Construction',
    sla_hours: 96,
    next_ref: ref('buy', '03B - Under Contract', 5),
  },
  {
    phase: 'buy',
    stage: '03B - Under Contract',
    step_number: 5,
    title: 'Clear to close?',
    type: 'decision',
    default_role: 'TC',
    decision_question:
      'Are inspection, funding, and title all cleared for closing?',
    gchat_thread: 'Finance',
    next_if_yes_ref: ref('buy', '03C - Closing', 1),
    next_if_no_ref: ref('buy', '03B - Under Contract', 3),
  },
  {
    phase: 'buy',
    stage: '03C - Closing',
    step_number: 1,
    title: 'Schedule closing',
    type: 'rule',
    default_role: 'TC',
    gchat_thread: 'TC',
    sla_hours: 24,
    next_ref: ref('buy', '03C - Closing', 2),
  },
  {
    phase: 'buy',
    stage: '03C - Closing',
    step_number: 2,
    title: 'Wire funds and record closing',
    type: 'rule',
    default_role: 'Funding Admin',
    gchat_thread: 'Finance',
    sla_hours: 24,
    next_ref: ref('fix', '04A - Kickoff', 1),
  },

  // ────────────────────────────────────────────────────────────
  // PHASE 4: FIX — renovation
  // ────────────────────────────────────────────────────────────
  {
    phase: 'fix',
    stage: '04A - Kickoff',
    step_number: 1,
    title: 'Schedule construction kickoff',
    type: 'rule',
    default_role: 'Jonathan',
    gchat_thread: 'Construction',
    sla_hours: 48,
    next_ref: ref('fix', '04A - Kickoff', 2),
  },
  {
    phase: 'fix',
    stage: '04A - Kickoff',
    step_number: 2,
    title: 'Open project budget and draw schedule',
    type: 'rule',
    default_role: 'Jonathan',
    gchat_thread: 'Finance',
    sla_hours: 24,
    next_ref: ref('fix', '04B - Active Renovation', 1),
  },
  {
    phase: 'fix',
    stage: '04B - Active Renovation',
    step_number: 1,
    title: 'Weekly site visit and photo update',
    type: 'rule',
    default_role: 'Rene',
    gchat_thread: 'Construction',
    sla_hours: 168,
    next_ref: ref('fix', '04B - Active Renovation', 2),
  },
  {
    phase: 'fix',
    stage: '04B - Active Renovation',
    step_number: 2,
    title: 'Weekly budget reconciliation',
    type: 'rule',
    default_role: 'Jonathan',
    gchat_thread: 'Finance',
    sla_hours: 168,
    next_ref: ref('fix', '04B - Active Renovation', 3),
  },
  {
    phase: 'fix',
    stage: '04B - Active Renovation',
    step_number: 3,
    title: 'Renovation complete?',
    type: 'decision',
    default_role: 'Rene',
    decision_question: 'Is the renovation punch list complete?',
    gchat_thread: 'Construction',
    next_if_yes_ref: ref('fix', '04C - Closeout', 1),
    next_if_no_ref: ref('fix', '04B - Active Renovation', 1),
  },
  {
    phase: 'fix',
    stage: '04C - Closeout',
    step_number: 1,
    title: 'Final walk-through and punch list',
    type: 'rule',
    default_role: 'Jonathan',
    gchat_thread: 'Construction',
    sla_hours: 48,
    next_ref: ref('fix', '04C - Closeout', 2),
  },
  {
    phase: 'fix',
    stage: '04C - Closeout',
    step_number: 2,
    title: 'Sell or rent?',
    type: 'decision',
    default_role: 'Santi',
    decision_question:
      'Should this property be sold (flip) or held as a rental?',
    gchat_thread: 'Finance',
    next_if_yes_ref: ref('sell', '05A - Listing', 1),
    next_if_no_ref: ref('rent', '05A - Lease Prep', 1),
  },

  // ────────────────────────────────────────────────────────────
  // PHASE 5a: SELL — exit via flip
  // ────────────────────────────────────────────────────────────
  {
    phase: 'sell',
    stage: '05A - Listing',
    step_number: 1,
    title: 'Stage and photograph property',
    type: 'rule',
    default_role: 'Andrea',
    gchat_thread: 'PM',
    sla_hours: 48,
    next_ref: ref('sell', '05A - Listing', 2),
  },
  {
    phase: 'sell',
    stage: '05A - Listing',
    step_number: 2,
    title: 'List on MLS',
    type: 'rule',
    default_role: 'Santi',
    gchat_thread: 'PM',
    sla_hours: 24,
    next_ref: ref('sell', '05B - Under Contract', 1),
  },
  {
    phase: 'sell',
    stage: '05B - Under Contract',
    step_number: 1,
    title: 'Accept buyer offer',
    type: 'rule',
    default_role: 'Santi',
    gchat_thread: 'TC',
    next_ref: ref('sell', '05B - Under Contract', 2),
  },
  {
    phase: 'sell',
    stage: '05B - Under Contract',
    step_number: 2,
    title: 'Close sale and disburse proceeds',
    type: 'rule',
    default_role: 'Funding Admin',
    gchat_thread: 'Finance',
  },

  // ────────────────────────────────────────────────────────────
  // PHASE 5b: RENT — exit via hold
  // ────────────────────────────────────────────────────────────
  {
    phase: 'rent',
    stage: '05A - Lease Prep',
    step_number: 1,
    title: 'Set rental rate and list unit',
    type: 'rule',
    default_role: 'Andrea',
    gchat_thread: 'PM',
    sla_hours: 48,
    next_ref: ref('rent', '05A - Lease Prep', 2),
  },
  {
    phase: 'rent',
    stage: '05A - Lease Prep',
    step_number: 2,
    title: 'Screen tenants',
    type: 'rule',
    default_role: 'Andrea',
    gchat_thread: 'PM',
    sla_hours: 168,
    next_ref: ref('rent', '05B - Occupied', 1),
  },
  {
    phase: 'rent',
    stage: '05B - Occupied',
    step_number: 1,
    title: 'Sign lease and collect first month + deposit',
    type: 'rule',
    default_role: 'Andrea',
    gchat_thread: 'PM',
    next_ref: ref('rent', '05B - Occupied', 2),
  },
  {
    phase: 'rent',
    stage: '05B - Occupied',
    step_number: 2,
    title: 'Refinance into long-term hold loan',
    type: 'rule',
    default_role: 'Funding Admin',
    gchat_thread: 'Finance',
  },
];
