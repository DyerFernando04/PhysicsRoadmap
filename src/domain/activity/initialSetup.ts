import { dayKey, scheduleGoal, type Goal, type Habits } from './habits';
export function validGoal(goal: Omit<Goal,'effectiveFrom'>): boolean {
  return ['time','topics','both'].includes(goal.mode) && Number.isInteger(goal.minutes) && goal.minutes>=1 && goal.minutes<=1440 && Number.isInteger(goal.topics) && goal.topics>=1 && goal.topics<=10000 && goal.studyDays.length>0 && goal.studyDays.every(d=>Number.isInteger(d)&&d>=0&&d<=6) && new Set(goal.studyDays).size===goal.studyDays.length;
}
export function setupHabits(habits: Habits, goal: Omit<Goal,'effectiveFrom'>, now: Date, hasProgress: boolean): Habits {
  if(!validGoal(goal)) throw new Error('Invalid daily goal');
  const today=dayKey(now,habits.timeZone);
  const fresh=!hasProgress && habits.goals.length===1 && habits.goals[0].effectiveFrom===today && !habits.sessions.length && !Object.keys(habits.topicDays).length;
  return {...habits,goals:fresh?[{...goal,effectiveFrom:today}]:scheduleGoal(habits.goals,goal,today)};
}
