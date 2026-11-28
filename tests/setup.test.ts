import {describe,it,expect} from 'vitest';
import {createHabits} from '../src/domain/activity/habits';
import {setupHabits,validGoal} from '../src/domain/activity/initialSetup';
import {freshData,parseSavedData,serialize} from '../src/services/storageService';
const now=new Date('2026-11-28T16:00:00Z');
const goal={mode:'topics' as const,minutes:60,topics:2,studyDays:[0,2,4]};
describe('first-run setup',()=>{
 it('starts a fresh profile with the chosen goal today',()=>{const h=createHabits(now,'America/Lima');expect(setupHabits(h,goal,now,false).goals).toEqual([{...goal,effectiveFrom:'2026-11-28'}]);});
 it('keeps previous goal history when changing setup',()=>{const h=createHabits(new Date('2026-11-27T16:00:00Z'),'America/Lima');const result=setupHabits(h,goal,now,false);expect(result.goals).toEqual([...h.goals,{...goal,effectiveFrom:'2026-11-29'}]);});
 it('does not retroactively change a goal after studying',()=>{const h=createHabits(now,'America/Lima');expect(setupHabits(h,goal,now,true).goals.length).toBe(2);});
 it('rejects invalid goals and empty or duplicate study days',()=>{expect(validGoal({...goal,topics:0})).toBe(false);expect(validGoal({...goal,studyDays:[]})).toBe(false);expect(validGoal({...goal,studyDays:[0,0]})).toBe(false);expect(()=>setupHabits(createHabits(now),{...goal,minutes:0},now,false)).toThrow();});
 it('does not force setup on legacy users',()=>expect(parseSavedData({completed:{},theme:'system'}).onboardingDone).toBe(true));
 it('round-trips a fresh or finished setup state',()=>{const data=freshData();expect(parseSavedData(JSON.parse(serialize(data))).onboardingDone).toBe(false);expect(parseSavedData(JSON.parse(serialize({...data,onboardingDone:true}))).onboardingDone).toBe(true);});
 it('rejects malformed setup state',()=>expect(()=>parseSavedData({...freshData(),onboardingDone:'yes'})).toThrow());
});
