const TIMER_STORAGE_KEY = 'vibe_coder_timer_setting_minutes';

/**
 * Formats seconds into mm:ss display string.
 */
export function formatSeconds(seconds: number): string {
  if (seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Retrieves the saved timer preference from localStorage.
 * Default is 20 minutes. Returns null for unlimited.
 */
export function getStoredTimerPreference(): number | null {
  try {
    const raw = localStorage.getItem(TIMER_STORAGE_KEY);
    if (raw === null) return 20; // default 20 minutes
    if (raw === 'unlimited') return null;
    const num = parseInt(raw, 10);
    if (!isNaN(num) && num >= 1 && num <= 120) {
      return num;
    }
    return 20;
  } catch {
    return 20;
  }
}

/**
 * Saves the timer preference to localStorage.
 */
export function saveTimerPreference(minutes: number | null): void {
  try {
    if (minutes === null) {
      localStorage.setItem(TIMER_STORAGE_KEY, 'unlimited');
    } else {
      localStorage.setItem(TIMER_STORAGE_KEY, String(minutes));
    }
  } catch {
    // localStorage might be unavailable in private browsing mode
  }
}
