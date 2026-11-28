export type GoalMode = 'time' | 'topics' | 'both';
export interface Goal { effectiveFrom:string; mode:GoalMode; minutes:number; topics:number; studyDays:number[] }
export interface StudySession { id:string; day:string; courseId:string; minutes:number; type:'learning'|'review'; createdAt:string }
export interface Habits { timeZone:string; goals:Goal[]; sessions:StudySession[]; topicDays:Record<string,string> }
export type DayStatus = 'achieved'|'partial'|'missed'|'rest'|'today'|'future'|'untracked';
export function dayKey(date:Date, timeZone:string):string {
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(date);
 const get=(type:string)=>parts.find(p=>p.type===type)!.value;
 return `${get('year')}-${get('month')}-${get('day')}`;
}
export function isDay(value:unknown):value is string {
 if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;
 const d=new Date(value+'T00:00:00Z');return Number.isFinite(+d)&&d.toISOString().slice(0,10)===value;
}
export function shiftDay(day:string,delta:number):string {const d=new Date(day+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+delta);return d.toISOString().slice(0,10);}
export function weekday(day:string):number {return (new Date(day+'T00:00:00Z').getUTCDay()+6)%7;}
export function createHabits(now=new Date(),timeZone=Intl.DateTimeFormat().resolvedOptions().timeZone):Habits {
 return {timeZone,goals:[{effectiveFrom:dayKey(now,timeZone),mode:'time',minutes:60,topics:3,studyDays:[0,1,2,3,4,5,6]}],sessions:[],topicDays:{}};
}
export function goalAt(goals:Goal[],day:string):Goal|undefined {let lo=0,hi=goals.length;while(lo<hi){const mid=(lo+hi)>>>1;if(goals[mid].effectiveFrom<=day)lo=mid+1;else hi=mid;}return goals[lo-1];}
export function scheduleGoal(goals:Goal[],goal:Omit<Goal,'effectiveFrom'>,today:string):Goal[] {
 const effectiveFrom=shiftDay(today,1);return [...goals.filter(g=>g.effectiveFrom<effectiveFrom),{...goal,effectiveFrom}];
}
export function activityIndex(h:Habits){
 const map=new Map<string,{minutes:number;topics:number}>();
 const get=(day:string)=>{let a=map.get(day);if(!a){a={minutes:0,topics:0};map.set(day,a);}return a;};
 for(const s of h.sessions)get(s.day).minutes+=s.minutes;
 for(const d of Object.values(h.topicDays))get(d).topics++;
 return map;
}
export function dailyActivity(h:Habits,day:string,today:string,index=activityIndex(h)) {
 const {minutes,topics}=index.get(day)??{minutes:0,topics:0};const goal=goalAt(h.goals,day);
 const timeProgress=goal?Math.min(1,minutes/goal.minutes):0;const topicProgress=goal?Math.min(1,topics/goal.topics):0;
 const progress=goal?.mode==='time'?timeProgress:goal?.mode==='topics'?topicProgress:Math.min(timeProgress,topicProgress);
 const scheduled=!!goal&&goal.studyDays.includes(weekday(day));const achieved=progress>=1;
 const status:DayStatus=day>today?'future':!goal?'untracked':!scheduled?'rest':achieved?'achieved':minutes||topics?'partial':day===today?'today':'missed';
 return {day,minutes,topics,goal,scheduled,achieved,progress,status};
}
export function streaks(h:Habits,today:string){
 let current=0,longest=0;const index=activityIndex(h);const start=h.goals[0]?.effectiveFrom;
 if(!start||start>today)return {current,longest};
 for(let d=start;d<=today;d=shiftDay(d,1)){
  const a=dailyActivity(h,d,today,index);if(!a.scheduled)continue;
  if(a.achieved){current++;longest=Math.max(current,longest);}else if(d!==today)current=0;
 }
 return {current,longest};
}
export function totals(h:Habits,today:string){const index=activityIndex(h);let minutes=0,activeDays=0,topics=0,achievedDays=0;
 for(const [day,a] of index){if(day>today)continue;minutes+=a.minutes;topics+=a.topics;if(a.minutes||a.topics)activeDays++;const d=dailyActivity(h,day,today,index);if(d.scheduled&&d.achieved)achievedDays++;}
 return {minutes,activeDays,topics,achievedDays};
}
