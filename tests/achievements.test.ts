import {describe,it,expect} from 'vitest';
import {evaluateAchievements,definitions,type AchievementMetrics} from '../src/domain/achievements/achievements';
const zero:AchievementMetrics={newTopics:0,finishedCourses:0,longestStreak:0,activeDays:0,achievedDays:0,minutes:0,reviewSessions:0};
const get=(m:AchievementMetrics,id:string)=>evaluateAchievements(m).find(a=>a.id===id)!;
describe('achievement engine',()=>{
 it('has unique definitions and no unlocked milestones initially',()=>{expect(new Set(definitions.map(d=>d.id)).size).toBe(definitions.length);expect(evaluateAchievements(zero).filter(a=>a.unlocked)).toEqual([]);});
 it('unlocks at exact time threshold and caps progress',()=>{expect(get({...zero,minutes:59},'first-hour').unlocked).toBe(false);expect(get({...zero,minutes:60},'first-hour').unlocked).toBe(true);expect(get({...zero,minutes:120},'first-hour').progress).toBe(100);});
 it('uses longest rather than current streak',()=>expect(get({...zero,longestStreak:7},'seven-streak').unlocked).toBe(true));
 it('keeps course coverage distinct from new topic milestones',()=>{const m={...zero,finishedCourses:1};expect(get(m,'first-course').unlocked).toBe(true);expect(get(m,'first-step').unlocked).toBe(false);});
 it('recalculates after a correction',()=>{expect(get({...zero,newTopics:10},'ten-topics').unlocked).toBe(true);expect(get({...zero,newTopics:9},'ten-topics').unlocked).toBe(false);});
});
