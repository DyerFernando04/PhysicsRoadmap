import { activityIndex, dailyActivity, shiftDay, totals, streaks, type Habits } from '../activity/habits';

export type Period = 7 | 30 | 90;
export interface CourseSummary { id:string; title:string; topicIds:readonly string[] }
export interface ChartBucket { start:string; end:string; minutes:number; topics:number; cumulativeTopics:number }

export function periodStatistics(h:Habits,today:string,period:Period) {
  const start=shiftDay(today,1-period);
  const index=activityIndex(h);
  const days=Array.from({length:period},(_,i)=>dailyActivity(h,shiftDay(start,i),today,index));
  const sessions=h.sessions.filter(s=>s.day>=start&&s.day<=today);
  const minutes=days.reduce((sum,d)=>sum+d.minutes,0);
  const topics=days.reduce((sum,d)=>sum+d.topics,0);
  const activeDays=days.filter(d=>d.minutes>0||d.topics>0).length;
  // An unfinished current day is not a failed goal. Rest and pre-tracking days are excluded.
  const eligible=days.filter(d=>d.scheduled&&(d.day<today||d.achieved));
  const achievedDays=eligible.filter(d=>d.achieved).length;
  const byCourse=new Map<string,number>();
  for(const s of sessions)byCourse.set(s.courseId,(byCourse.get(s.courseId)??0)+s.minutes);
  const reviewMinutes=sessions.filter(s=>s.type==='review').reduce((sum,s)=>sum+s.minutes,0);
  // Cumulative series starts with the tracked completions before this period, not legacy progress.
  let cumulativeTopics=0;
  for(const [day,a] of index)if(day<start)cumulativeTopics+=a.topics;
  const baseline=cumulativeTopics;
  const size=period===90?7:period===30?3:1;
  const buckets:ChartBucket[]=[];
  for(let i=0;i<days.length;i+=size){
    const group=days.slice(i,i+size);
    const newTopics=group.reduce((sum,d)=>sum+d.topics,0);
    cumulativeTopics+=newTopics;
    buckets.push({start:group[0].day,end:group[group.length-1].day,minutes:group.reduce((sum,d)=>sum+d.minutes,0),topics:newTopics,cumulativeTopics});
  }
  return {start,end:today,minutes,topics,activeDays,achievedDays,scheduledDays:eligible.length,goalRate:eligible.length?achievedDays/eligible.length*100:null,sessionCount:sessions.length,reviewMinutes,learningMinutes:minutes-reviewMinutes,averageActiveMinutes:activeDays?minutes/activeDays:0,byCourse,buckets,baseline};
}
export function academicStatistics(courses:readonly CourseSummary[],completed:Readonly<Record<string,string>>,prior:Readonly<Record<string,boolean>>) {
  const rows=courses.map(c=>{const ids=[...new Set(c.topicIds)];const done=ids.filter(id=>Object.hasOwn(completed,id));const priorCount=done.filter(id=>prior[id]===true).length;return {id:c.id,title:c.title,total:ids.length,completed:done.length,prior:priorCount,other:done.length-priorCount};});
  const allIds=[...new Set(courses.flatMap(c=>c.topicIds))];
  const done=allIds.filter(id=>Object.hasOwn(completed,id));
  const priorCount=done.filter(id=>prior[id]===true).length;
  return {rows,total:allIds.length,completed:done.length,prior:priorCount,other:done.length-priorCount,finishedCourses:rows.filter(r=>r.total>0&&r.completed===r.total).length};
}
export function lifetimeStatistics(h:Habits,today:string){return {...totals(h,today),...streaks(h,today),reviewSessions:h.sessions.filter(s=>s.day<=today&&s.type==='review').length};}
