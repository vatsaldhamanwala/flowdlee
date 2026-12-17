// "Daily rhythm" needs tasks to have a scheduled clock time, which the Task model doesn't have
// (that's really the output of AI scheduling, out of scope here) -> kept fully mock for now.
export const PLANNER_MOCK_RHYTHM = [
  { time: '9:00', title: 'Focus', subtitle: 'Review pull requests', type: 'focus' as const, active: false },
  { time: '9:50', title: 'Short break', subtitle: '10 min', type: 'break' as const, active: false },
  { time: '10:00', title: 'Focus', subtitle: 'Write API integration', type: 'focus' as const, active: true },
  { time: '10:50', title: 'Short break', subtitle: '10 min', type: 'break' as const, active: false },
  { time: '11:00', title: 'Focus', subtitle: 'Prepare design review notes', type: 'focus' as const, active: false },
];

// Focus/Breaks need FocusSession/BreakSession; Tasks is real, passed in separately by the caller
export const PLANNER_MOCK_STATS = { focus: '3h 10m', breaks: 5 };
