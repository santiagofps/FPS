/**
 * Unit test for flow seed data integrity.
 *
 * Verifies that every next_ref / next_if_yes_ref / next_if_no_ref in the
 * seed resolves to a real step — no dangling flow references.
 */
import { FLOW_STEPS } from '../lib/seed/flow-steps';

describe('flow-steps seed', () => {
  const keys = new Set(
    FLOW_STEPS.map((s) => `${s.phase}:${s.stage}:${s.step_number}`)
  );

  it('has no dangling next_ref references', () => {
    for (const s of FLOW_STEPS) {
      for (const r of [s.next_ref, s.next_if_yes_ref, s.next_if_no_ref]) {
        if (r) expect(keys.has(r)).toBe(true);
      }
    }
  });

  it('decision steps always have both yes and no branches', () => {
    for (const s of FLOW_STEPS) {
      if (s.type === 'decision') {
        expect(s.next_if_yes_ref).toBeDefined();
        expect(s.next_if_no_ref).toBeDefined();
        expect(s.decision_question).toBeDefined();
      }
    }
  });

  it('has at least one step per phase', () => {
    const phases = new Set(FLOW_STEPS.map((s) => s.phase));
    expect(phases).toEqual(
      new Set(['find', 'analyze', 'buy', 'fix', 'sell', 'rent'])
    );
  });
});
