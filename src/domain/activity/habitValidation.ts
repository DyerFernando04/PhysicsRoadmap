import {createHabits,isDay,type Habits,type Goal,type StudySession} from './habits';
export function parseHabits(value:unknown):Habits {
 if(value===undefined)return createHabits();
 if(!value||typeof value!=='object')throw new Error('Invalid habit data');
 const h=value as Habits;
 if(typeof h.timeZone!=='string')throw new Error('Invalid time zone');
 new Intl.DateTimeFormat('en',{timeZone:h.timeZone});
 const validInt=(v:unknown,max:number)=>typeof v==='number'&&Number.isInteger(v)&&v>=1&&v<=max;
 const validGoal=(g:Goal)=>!!g&&isDay(g.effectiveFrom)&&['time','topics','both'].includes(g.mode)&&validInt(g.minutes,1440)&&validInt(g.topics,10000)&&Array.isArray(g.studyDays)&&g.studyDays.length>0&&g.studyDays.every(d=>Number.isInteger(d)&&d>=0&&d<=6)&&new Set(g.studyDays).size===g.studyDays.length;
 if(!Array.isArray(h.goals)||!h.goals.length||!h.goals.every(validGoal)||h.goals[0].effectiveFrom<'2000-01-01'||h.goals.some((g,i)=>i>0&&g.effectiveFrom<=h.goals[i-1].effectiveFrom))throw new Error('Invalid goals');
 const validSession=(s:StudySession)=>!!s&&typeof s.id==='string'&&s.id.length>0&&isDay(s.day)&&s.day>=h.goals[0].effectiveFrom&&typeof s.courseId==='string'&&validInt(s.minutes,1440)&&['learning','review'].includes(s.type)&&typeof s.createdAt==='string'&&Number.isFinite(Date.parse(s.createdAt));
 if(!Array.isArray(h.sessions)||!h.sessions.every(validSession)||new Set(h.sessions.map(s=>s.id)).size!==h.sessions.length)throw new Error('Invalid sessions');
 if(!h.topicDays||typeof h.topicDays!=='object'||Array.isArray(h.topicDays)||!Object.values(h.topicDays).every(d=>isDay(d)&&d>=h.goals[0].effectiveFrom))throw new Error('Invalid topic activity');
 return h;
}
