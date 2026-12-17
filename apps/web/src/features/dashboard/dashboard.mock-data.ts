// Placeholder content for sections with no backend yet (FocusSession, BreakSession, DailyAnalytics).
// Clearly isolated here so it's easy to find and delete once those modules exist.

export const MOCK_ACTIVE_FOCUS = {
  remainingLabel: '38:42',
  taskTitle: 'Write API integration',
  progressPercent: 70,
};

export const MOCK_NEXT_BREAK = {
  minutesAway: 18,
  title: 'Eye rest',
  description: 'Look at something far away for 20 seconds.',
};

export const MOCK_BREAK_HEALTH = {
  score: 76,
  status: 'Steady',
  summary: 'You took 4 of 5 planned breaks today.',
};

export const GENTLE_REMINDER = {
  message: 'A glass of water during your next break keeps your energy steady.',
};

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MOCK_PAST_MINUTES = [90, 150, 180, 200, 130, 0, 0];

// bars for days up to and including today use mock minutes; future days stay empty
export function getMockWeeklyRhythm(today: Date) {
  const todayIndex = today.getDay();

  return WEEKDAY_LABELS.map((label, index) => ({
    label,
    minutes: index <= todayIndex ? MOCK_PAST_MINUTES[index] : 0,
    isToday: index === todayIndex,
  }));
}
