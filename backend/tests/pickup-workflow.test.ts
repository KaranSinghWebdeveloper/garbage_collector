import { describe, it, expect } from 'vitest';
import { ALLOWED_PICKUP_TRANSITIONS } from '../src/constants/statuses.js';

describe('Pickup Status Workflow Transition Rules', () => {
  it('should allow valid transition from REQUESTED to ASSIGNED or CANCELLED', () => {
    const allowed = ALLOWED_PICKUP_TRANSITIONS['REQUESTED'];
    expect(allowed).toContain('ASSIGNED');
    expect(allowed).toContain('CANCELLED');
    expect(allowed).not.toContain('COLLECTED');
  });

  it('should allow valid transition from ACCEPTED to ON_THE_WAY', () => {
    const allowed = ALLOWED_PICKUP_TRANSITIONS['ACCEPTED'];
    expect(allowed).toContain('ON_THE_WAY');
    expect(allowed).not.toContain('ARRIVED');
  });

  it('should forbid transitions out of terminal COLLECTED state', () => {
    const allowed = ALLOWED_PICKUP_TRANSITIONS['COLLECTED'];
    expect(allowed).toHaveLength(0);
  });
});
