import {
  Activity,
  Bell,
  BellOff,
  Building2,
  Clock,
  Code2,
  Eye,
  Home,
  Hourglass,
  Laptop,
  Layers,
  Maximize2,
  Palette,
  PersonStanding,
  Scale,
  SlidersHorizontal,
  Sparkles,
  Target,
  Timer,
  User,
  Users,
  Volume2,
  type LucideIcon,
} from 'lucide-react';
import { BreakRhythm, ReminderStyle, WellnessGoal, Weekday, WorkMode, WorkStyle } from './onboarding.types';

export interface Option<T extends string> {
  value: T;
  label: string;
  description?: string;
  icon: LucideIcon;
  badge?: string;
}

export const WORK_MODE_OPTIONS: Option<WorkMode>[] = [
  { value: 'REMOTE', label: 'Remote', description: 'Working primarily from home or different locations.', icon: Home },
  { value: 'OFFICE', label: 'Office', description: 'A traditional workplace or dedicated corporate space.', icon: Building2 },
  { value: 'HYBRID', label: 'Hybrid', description: 'Splitting time between the office and remote locations.', icon: Laptop },
  { value: 'FREELANCE', label: 'Freelance', description: 'Independent work, often in varying co-working spaces.', icon: User },
];

export const WEEKDAY_OPTIONS: Option<Weekday>[] = [
  { value: 'MON', label: 'M', icon: Clock },
  { value: 'TUE', label: 'T', icon: Clock },
  { value: 'WED', label: 'W', icon: Clock },
  { value: 'THU', label: 'T', icon: Clock },
  { value: 'FRI', label: 'F', icon: Clock },
  { value: 'SAT', label: 'S', icon: Clock },
  { value: 'SUN', label: 'S', icon: Clock },
];

export const WORK_STYLE_OPTIONS: Option<WorkStyle>[] = [
  { value: 'CODING', label: 'Coding / Development', description: 'Long stretches of logical deep work.', icon: Code2 },
  { value: 'DEEP_FOCUS', label: 'Deep focus', description: 'Analysis, writing, or strategic planning.', icon: Timer },
  { value: 'MEETINGS_HEAVY', label: 'Meetings-heavy', description: 'Frequent calls and collaborative sessions.', icon: Users },
  { value: 'CREATIVE', label: 'Creative work', description: 'Design, visual arts, or brainstorming.', icon: Palette },
  { value: 'MIXED', label: 'Mixed work', description: 'A balanced mix of tasks throughout the day.', icon: Layers },
];

export const WELLNESS_GOAL_OPTIONS: Option<WellnessGoal>[] = [
  { value: 'EYE_COMFORT', label: 'Eye comfort', icon: Eye },
  { value: 'BACK_POSTURE', label: 'Back posture', icon: PersonStanding },
  { value: 'STRESS_LEVEL', label: 'Stress level', icon: Activity },
  { value: 'LONG_SITTING', label: 'Long sitting', icon: Clock },
  { value: 'FOCUS_CONSISTENCY', label: 'Focus consistency', icon: Target },
  { value: 'WORK_LIFE_BALANCE', label: 'Work-life balance', icon: Scale },
];

export const BREAK_RHYTHM_OPTIONS: Option<BreakRhythm>[] = [
  { value: 'FOCUS_25', label: '25 min focus', description: '25 min focus · 5 min break. Classic Pomodoro, best for intense tasks.', icon: Timer },
  { value: 'FOCUS_45', label: '45 min focus', description: '45 min focus · 10 min break. A balanced deep work cycle.', icon: Clock },
  { value: 'FOCUS_60', label: '60 min focus', description: '60 min focus · 15 min break. Extended flow for complex problems.', icon: Hourglass },
  {
    value: 'SMART',
    label: 'Smart recommendation',
    description: 'Starts balanced, then adjusts as Flowdlee learns your focus patterns.',
    icon: Sparkles,
    badge: 'Recommended',
  },
  { value: 'CUSTOM', label: 'Custom', description: 'Choose your own focus and break lengths.', icon: SlidersHorizontal },
];

export const REMINDER_STYLE_OPTIONS: Option<ReminderStyle>[] = [
  { value: 'SILENT', label: 'Silent', description: 'A quiet badge in the app. No pop-ups, no sound.', icon: BellOff },
  { value: 'BROWSER', label: 'Browser notification', description: 'A soft pop-up, even when Flowdlee is in another tab.', icon: Bell },
  {
    value: 'SOUND_AND_BROWSER',
    label: 'Sound + browser notification',
    description: 'A pop-up with a calm chime. Hard to miss, easy on the ears.',
    icon: Volume2,
  },
  {
    value: 'FULLSCREEN_NUDGE',
    label: 'Full-screen gentle nudge',
    description: 'A calm break screen that helps you step away fully.',
    icon: Maximize2,
  },
];

export const CUSTOM_FOCUS_MINUTES = { min: 15, max: 120, step: 5, default: 50 };
export const CUSTOM_BREAK_MINUTES = { min: 5, max: 30, step: 5, default: 10 };

export interface StepDef {
  step: number;
  title: string;
  subtitle: string;
  proTip: string;
}

export const STEP_DEFS: StepDef[] = [
  {
    step: 1,
    title: 'Where do you usually work from?',
    subtitle: "We'll customize your Flowdlee environment based on your physical surroundings to help you maintain deep focus.",
    proTip: 'A clean space is a clean mind. Start your day by defining your zone.',
  },
  {
    step: 2,
    title: 'When does your workday usually start and end?',
    subtitle: 'We use this to suggest the best times for deep focus and mindful breaks within your actual availability.',
    proTip: 'Consistency is the key to focus. A predictable rhythm helps your brain enter deep work faster.',
  },
  {
    step: 3,
    title: 'What does your day mostly look like?',
    subtitle: "We'll tailor your focus rhythm to your main work activity so deep work is never interrupted.",
    proTip: 'Pick what fills most of your day. Flowdlee protects those hours first.',
  },
  {
    step: 4,
    title: 'What should Flowdlee help you protect?',
    subtitle: 'We design your focus cycles and break reminders around your health priorities. Select all that apply.',
    proTip: 'You can pick several goals. Flowdlee spaces the reminders so they never pile up.',
  },
  {
    step: 5,
    title: 'How often do you want to pause?',
    subtitle: "Consistent breaks prevent cognitive fatigue. Let's set a rhythm that matches your natural flow of energy.",
    proTip: 'Not sure? Start with the smart recommendation. You can fine-tune it after a week.',
  },
  {
    step: 6,
    title: 'How should we remind you to pause?',
    subtitle: 'Choose how Flowdlee gets your attention. Gentle by default, never intrusive.',
    proTip: 'Reminders only fire inside your working hours, and never while you are in a meeting block.',
  },
];
