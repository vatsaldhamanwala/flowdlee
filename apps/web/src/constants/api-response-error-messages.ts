export const APP = {
  RUNNING: 'Flowdlee API is running',
  HEALTH: 'Flowdlee API is healthy',
  DB_HEALTH: 'Database connection is healthy',
  DB_NOT_HEALTH: 'Database connection is not healthy',
};

export const ERROR = {
  SOMETHING_WENT_WRONG: 'Something went wrong',
};

export const VALIDATION = {
  FAILED: 'Validation failed',
};

export const USER = {
  ACCOUNT_CREATED: 'welcome to Flowdlee! Your account has been created successfully',
  NOT_FOUND: 'User not found',
  TEST: 'User test success',
  UPDATED: 'User updated successfully',
  DELETED: 'User deleted successfully',
  EMAIL_ALREADY_EXISTS: 'User with this email is already exists',
  INVALID_CREDENTIALS: 'Unauthorized, Invalid email or password',
  LOGIN_SUCCESS: 'Welcome! you are logged in successfully into Flowdlee',
  LOGOUT_SUCCESS: 'Logged out successfully',
  UNAUTHORIZED: 'Authentication required',
  FETCHED: 'Current user fetch successfully',
};

export const TOKEN = {
  INVALID_REFRESH_TOKEN: 'Invalid or expired refresh token',
  REFRESH_SUCCESS: 'Token refreshed successfully',
};

export const ONBOARDING_RESPONSE = {
  FETCHED: 'User Onboarding answers fetched successfully.',
  SAVED: 'User Onboarding answers saved successfully.',
  SUBMITTED: 'Onboarding completed. Your workday rhythm is ready.',
};

export const USER_PREFERENCES = {
  FETCHED: 'User preferences fetched successfully.',
  UPDATED: 'User preferences updated successfully.',
  RESET: 'User preferences reset to recommended.',
  NOT_FOUND: 'User preferences not found. Please complete onboarding first.',
};

export const DAILY_PLAN = {
  CREATED: 'Daily plan created successfully.',
  FETCHED: 'Daily plan fetched successfully.',
  LIST_FETCHED: 'Daily plans fetched successfully.',
  UPDATED: 'Daily plan updated successfully.',
  NOT_FOUND: 'Daily plan not found.',
  ALREADY_EXISTS: 'A daily plan already exists for this date.',
  ONBOARDING_REQUIRED: 'Please complete onboarding first.',
  PAST_DATE_NOT_ALLOWED: 'Cannot create a daily plan for a past date.',
  INVALID_DATE: 'Date must look like 2026-01-31.',
  INVALID_RANGE: '"from" must be on or before "to".',
  RANGE_TOO_LARGE: 'Date range cannot exceed 90 days.',
  INVALID_ID: 'Daily plan id must be a valid UUID.',
};

export const TASK = {
  CREATED: 'Task created successfully.',
  FETCHED: 'Task fetched successfully.',
  LIST_FETCHED: 'Tasks fetched successfully.',
  UPDATED: 'Task updated successfully.',
  DELETED: 'Task deleted successfully.',
  REORDERED: 'Tasks reordered successfully.',
  NOT_FOUND: 'Task not found.',
  DAILY_PLAN_NOT_FOUND: 'Daily plan not found.',
  ONBOARDING_REQUIRED: 'Please complete onboarding first.',
  TERMINAL_STATUS_LOCKED: 'This task is already completed, skipped, or cancelled and cannot be changed further.',
  INVALID_ID: 'Task id must be a valid UUID.',
  INVALID_DAILY_PLAN_ID: 'Daily plan id must be a valid UUID.',
  INVALID_DATE: 'Date must look like 2026-01-31.',
  INVALID_TASK_IDS: 'taskIds must be a non-empty list of unique task ids.',
  SOME_TASKS_NOT_FOUND: "One or more taskIds don't exist or don't belong to you.",
};
