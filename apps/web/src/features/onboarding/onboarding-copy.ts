import type { ReminderStyle, WorkStyle } from './onboarding.types';

export function formatTime12h(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${period}`;
}

function addMinutes(hhmm: string, minutes: number): string {
  const [h, m] = hhmm.split(':').map(Number);
  const total = (((h * 60 + m + minutes) % (24 * 60)) + 24 * 60) % (24 * 60);
  const nh = Math.floor(total / 60);
  const nm = total % 60;
  return `${String(nh).padStart(2, '0')}:${String(nm).padStart(2, '0')}`;
}

// a simple heuristic: the deepest window starts 30 minutes after clock-in and runs 2 hours
export function deepestFocusWindow(workStartTime: string): { start: string; end: string } {
  const start = addMinutes(workStartTime, 30);
  const end = addMinutes(start, 120);
  return { start: formatTime12h(start), end: formatTime12h(end) };
}

export function schedulingSuggestion(workStartTime?: string): string | null {
  if (!workStartTime) return null;
  const { start, end } = deepestFocusWindow(workStartTime);
  return `Based on your hours, I'll suggest ${start} to ${end} as your deepest focus window. You can change it any time.`;
}

export function previewFocusWindowSuggestion(workStartTime?: string): string | null {
  if (!workStartTime) return null;
  const { start, end } = deepestFocusWindow(workStartTime);
  return `Your deepest focus window looks like ${start} to ${end}. Flowdlee will protect it first.`;
}

const WORK_STYLE_CONTEXT: Record<WorkStyle, string> = {
  CODING: 'long coding days',
  DEEP_FOCUS: 'deep focus days',
  MEETINGS_HEAVY: 'meeting-heavy days',
  CREATIVE: 'creative days',
  MIXED: 'mixed days',
};

const SUGGESTED_GOALS_BY_WORK_STYLE: Record<WorkStyle, string> = {
  CODING: 'Eye comfort and Back posture',
  DEEP_FOCUS: 'Focus consistency and Eye comfort',
  MEETINGS_HEAVY: 'Stress level and Work-life balance',
  CREATIVE: 'Stress level and Back posture',
  MIXED: 'Eye comfort and Stress level',
};

export function wellnessSuggestion(workStyle?: WorkStyle): string | null {
  if (!workStyle) return null;
  return `For ${WORK_STYLE_CONTEXT[workStyle]}, ${SUGGESTED_GOALS_BY_WORK_STYLE[workStyle]} are good places to start.`;
}

const SUGGESTED_REMINDER_BY_WORK_STYLE: Record<WorkStyle, string> = {
  CODING: 'a sound with a browser notification is easy to notice without breaking your flow.',
  DEEP_FOCUS: 'a full-screen gentle nudge helps make sure a break actually happens.',
  MEETINGS_HEAVY: 'a silent badge avoids interrupting your calls.',
  CREATIVE: 'a browser notification keeps the nudge light without breaking flow.',
  MIXED: 'a browser notification with sound balances visibility and calm.',
};

export function reminderSuggestion(workStyle?: WorkStyle): string | null {
  if (!workStyle) return null;
  return `For ${WORK_STYLE_CONTEXT[workStyle]}, ${SUGGESTED_REMINDER_BY_WORK_STYLE[workStyle]}`;
}

export const REMINDER_STYLE_SHORT_LABEL: Record<ReminderStyle, string> = {
  SILENT: 'Silent',
  BROWSER: 'Browser',
  SOUND_AND_BROWSER: 'Browser + sound',
  FULLSCREEN_NUDGE: 'Full-screen nudge',
};
