import {describe,it,expect} from 'vitest';
import {createHabits,dailyActivity,dayKey,streaks,scheduleGoal,totals,shiftDay} from '../src/domain/activity/habits';
import {parseSavedData} from '../src/services/storageService';
const start='2026-11-23';
const make=()=>createHabits(new Date(start+'T12:00:00Z'),'America/Lima');
function log(h:ReturnType<typeof make>,day:string,minutes=60){h.sessions.push({id:day,day,minutes,courseId:'PHY-01',type:'learning',createdAt:day+'T12:00:00Z'});}
describe('habit engine',()=>{
 it('uses study timezone across midnight',()=>expect(dayKey(new Date('2026-11-28T03:00:00Z'),'America/Lima')).toBe('2026-11-27'));
 it('handles month and leap day boundaries',()=>expect(shiftDay('2028-02-28',1)).toBe('2028-02-29'));
 it('does not retroactively count legacy progress',()=>{const d=parseSavedData({completed:{a:'2026-11-27T20:00:00Z'},theme:'light'});expect(d.habits.topicDays).toEqual({});expect(d.completed.a).toBeTruthy();});
 it('counts only recorded time toward time goals',()=>{const h=make();h.topicDays.a=start;expect(dailyActivity(h,start,start).achieved).toBe(false);log(h,start);expect(dailyActivity(h,start,start).achieved).toBe(true);});
 it('requires both targets in combined mode',()=>{const h=make();h.goals[0].mode='both';log(h,start);h.topicDays={a:start,b:start};expect(dailyActivity(h,start,start).achieved).toBe(false);h.topicDays.c=start;expect(dailyActivity(h,start,start).achieved).toBe(true);});
 it('preserves current streak during an unfinished today',()=>{const h=make();log(h,start);log(h,'2026-11-24');expect(streaks(h,'2026-11-25')).toEqual({current:2,longest:2});});
 it('breaks a streak after a missed scheduled day',()=>{const h=make();log(h,start);log(h,'2026-11-24');log(h,'2026-11-26');expect(streaks(h,'2026-11-26')).toEqual({current:1,longest:2});});
 it('does not break or extend a streak on rest days',()=>{const h=make();h.goals[0].studyDays=[0,2];log(h,start);log(h,'2026-11-24');log(h,'2026-11-25');expect(streaks(h,'2026-11-25')).toEqual({current:2,longest:2});expect(dailyActivity(h,'2026-11-24','2026-11-25').status).toBe('rest');});
 it('applies changed goals tomorrow without changing history',()=>{const h=make();log(h,start);h.goals=scheduleGoal(h.goals,{mode:'time',minutes:90,topics:3,studyDays:[0,1,2,3,4,5,6]},start);log(h,'2026-11-24');expect(dailyActivity(h,start,'2026-11-24').achieved).toBe(true);expect(dailyActivity(h,'2026-11-24','2026-11-24').achieved).toBe(false);});
 it('recalculates after removing time or completion',()=>{const h=make();h.goals[0].mode='topics';h.goals[0].topics=1;h.topicDays.a=start;log(h,start);expect(totals(h,start).achievedDays).toBe(1);delete h.topicDays.a;h.sessions=[];expect(totals(h,start).activeDays).toBe(0);});
 it('preserves saved habit history',()=>{const h=make();log(h,start);expect(parseSavedData({completed:{},theme:'system',habits:h}).habits).toEqual(h);});
 it('rejects invalid habit dates',()=>{const h=make();h.topicDays.a='2026-02-30';expect(()=>parseSavedData({completed:{},theme:'system',habits:h})).toThrow();});
});
