/**
 * 生成本地时区的 YYYY-MM-DD 日期键。
 *
 * 注意：不要用 `new Date().toISOString().slice(0, 10)` 取日期，
 * 那是 UTC 日期，在东八区每天 00:00-08:00 会记到前一天。
 */
export function formatDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** 今天（本地时区）的日期键。 */
export function todayKey(): string {
  return formatDateKey(new Date());
}

/** 在 YYYY-MM-DD 日期键上加减天数，返回新的日期键（本地时区，跨月/跨年安全）。 */
export function addDays(dateKey: string, offset: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + offset);
  return formatDateKey(dt);
}
