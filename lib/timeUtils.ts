// Pure, server- and client-safe time utility helpers.
// Keep these free of any database or Node-specific imports so they can
// be imported from client components without pulling server code.

// Check-in window: 17:00 (5:00 PM) to 19:00 (7:00 PM)
const CHECKIN_START_TIME = '17:00:00'; // 5:00 PM
const CHECKIN_END_TIME = '19:00:00'; // 7:00 PM

// Late threshold stays at 18:20 (6:20 PM)
const LATE_THRESHOLD_TIME = '18:20:00'; // 6:20 PM

// Auto-deactivate for checkout: 23:40 (11:40 PM)
const CHECKOUT_AUTO_DEACTIVATE_TIME = '23:40:00';

// Generic time comparison helper. Returns -1 if a < b, 0 if equal, 1 if a > b
export function compareTimes(a: string, b: string): number {
  const [ah, am] = a.split(':').map(Number);
  const [bh, bm] = b.split(':').map(Number);
  if (ah < bh) return -1;
  if (ah > bh) return 1;
  if (am < bm) return -1;
  if (am > bm) return 1;
  return 0;
}

export function isLate(clockInTime: string): boolean {
  return compareTimes(clockInTime, LATE_THRESHOLD_TIME) === 1;
}

export function isWithinCheckInWindow(time: string): boolean {
  const t = time.split(':').slice(0, 2).join(':') + ':00';
  return compareTimes(t, CHECKIN_START_TIME) >= 0 && compareTimes(t, CHECKIN_END_TIME) <= 0;
}

export function isCheckoutAllowed(time: string): boolean {
  const t = time.split(':').slice(0, 2).join(':') + ':00';
  return compareTimes(t, CHECKOUT_AUTO_DEACTIVATE_TIME) === -1;
}

export function formatTime(date: Date): string {
  return date.toTimeString().split(' ')[0];
}

export function formatDate(date: Date): string {
  return date.toISOString().split('T')[0];
}

export function calculateHours(clockIn: string, clockOut: string): number {
  const [inHours, inMinutes] = clockIn.split(':').map(Number);
  const [outHours, outMinutes] = clockOut.split(':').map(Number);
  const inTotalMinutes = inHours * 60 + inMinutes;
  const outTotalMinutes = outHours * 60 + outMinutes;
  return (outTotalMinutes - inTotalMinutes) / 60;
}

export default {
  compareTimes,
  isLate,
  isWithinCheckInWindow,
  isCheckoutAllowed,
  formatTime,
  formatDate,
  calculateHours
};
