import { describe, it, expect } from 'vitest';
import { addDays, formatDateKey } from '../date';

describe('formatDateKey', () => {
  it('formats dates as local YYYY-MM-DD with zero padding', () => {
    expect(formatDateKey(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(formatDateKey(new Date(2026, 8, 9))).toBe('2026-09-09');
    expect(formatDateKey(new Date(2026, 11, 31))).toBe('2026-12-31');
    expect(formatDateKey(new Date(2024, 1, 29))).toBe('2024-02-29');
  });

  it('uses local date components near midnight (not UTC)', () => {
    // Early morning and late night in local time must stay on the same local day.
    expect(formatDateKey(new Date(2026, 0, 5, 0, 0, 0))).toBe('2026-01-05');
    expect(formatDateKey(new Date(2026, 0, 5, 0, 30, 0))).toBe('2026-01-05');
    expect(formatDateKey(new Date(2026, 0, 5, 23, 59, 59))).toBe('2026-01-05');
  });
});

describe('addDays', () => {
  it('returns the same date for offset 0', () => {
    expect(addDays('2026-01-15', 0)).toBe('2026-01-15');
  });

  it('crosses month boundaries in both directions', () => {
    expect(addDays('2026-01-31', 1)).toBe('2026-02-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
    expect(addDays('2026-04-30', 1)).toBe('2026-05-01');
    expect(addDays('2026-05-01', -1)).toBe('2026-04-30');
    expect(addDays('2026-01-15', -20)).toBe('2025-12-26');
    expect(addDays('2025-12-31', 31)).toBe('2026-01-31');
  });

  it('handles leap-year February boundaries', () => {
    expect(addDays('2024-02-28', 1)).toBe('2024-02-29');
    expect(addDays('2024-02-29', 1)).toBe('2024-03-01');
    expect(addDays('2024-02-29', -1)).toBe('2024-02-28');
    expect(addDays('2024-03-01', -1)).toBe('2024-02-29');
    expect(addDays('2024-02-28', 2)).toBe('2024-03-01');
  });

  it('handles non-leap February and century non-leap years', () => {
    expect(addDays('2026-02-28', 1)).toBe('2026-03-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
    expect(addDays('2100-02-28', 1)).toBe('2100-03-01');
    expect(addDays('2000-02-28', 1)).toBe('2000-02-29');
  });

  it('crosses year boundaries in both directions', () => {
    expect(addDays('2025-12-31', 1)).toBe('2026-01-01');
    expect(addDays('2026-01-01', -1)).toBe('2025-12-31');
    expect(addDays('2024-12-31', 1)).toBe('2025-01-01');
    expect(addDays('2025-01-01', -1)).toBe('2024-12-31');
  });
});
