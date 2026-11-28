import {dayKey,scheduleGoal,isDay,type Goal,type StudySession} from '../domain/activity/habits';
import { create } from 'zustand';
import { load, save, type SavedData, type Theme } from '../services/storageService';
import { allTopics, courses, topicIds } from '../services/curriculumService';
interface LearningState extends SavedData {
  warning:string|null; toggleTopic:(id:string,prior?:boolean)=>void;
  setResumeTopic:(id:string)=>void;
  logSession:(session:Omit<StudySession,'id'|'createdAt'>)=>boolean;
  deleteSession:(id:string)=>void;
  setGoal:(goal:Omit<Goal,'effectiveFrom'>)=>void;
  setTheme:(theme:Theme)=>void; setActivePath:(id:string)=>void;
  toggleCustomCourse:(id:string)=>void;
}
const loaded=load();
export const useLearningStore=create<LearningState>((set,get)=>{
  function update(patch:Partial<SavedData>) {
    const {completed,theme,prior,activePath,customCourses,lastStudied,resumeTopicId,habits}=get();
    const data:SavedData={completed,theme,prior,activePath,customCourses,lastStudied,resumeTopicId,habits,...patch};
    const warning=loaded.warning??(save(data)?null:'Changes could not be saved. They will be lost when this page closes.');
    set({...data,warning});
  }
  // Save the initial tracking date even if the first visit has no activity.
  const initialWarning=loaded.warning??(save(loaded.data)?null:'Changes could not be saved.');
  return {...loaded.data,warning:initialWarning,
    toggleTopic(id,asPrior=false) {
      if(!topicIds.has(id))return;
      let resumeTopicId=get().resumeTopicId;
      const habits={...get().habits,topicDays:{...get().habits.topicDays}};
      const completed={...get().completed},prior={...get().prior},lastStudied={...get().lastStudied};
      if(Object.hasOwn(completed,id)){delete completed[id];delete prior[id];delete habits.topicDays[id];}
      else {const now=new Date().toISOString();completed[id]=now;if(asPrior)prior[id]=true;else {delete prior[id];const courseId=allTopics.find(t=>t.id===id)!.courseId;lastStudied[courseId]=now;resumeTopicId=id;habits.topicDays[id]=dayKey(new Date(now),habits.timeZone);}}
      update({completed,prior,lastStudied,resumeTopicId,habits});
    },
    setResumeTopic(id){if(topicIds.has(id)&&!Object.hasOwn(get().completed,id))update({resumeTopicId:id});},
    logSession(session){
      const h=get().habits;const today=dayKey(new Date(),h.timeZone);
      if(!isDay(session.day)||session.day<h.goals[0].effectiveFrom||session.day>today||!courses.some(c=>c.id===session.courseId)||!Number.isInteger(session.minutes)||session.minutes<1||session.minutes>1440||!['learning','review'].includes(session.type))return false;
      update({habits:{...h,sessions:[...h.sessions,{...session,id:crypto.randomUUID(),createdAt:new Date().toISOString()}]}});return true;
    },
    deleteSession(id){const h=get().habits;update({habits:{...h,sessions:h.sessions.filter(s=>s.id!==id)}});},
    setGoal(goal){if(!['time','topics','both'].includes(goal.mode)||!Number.isInteger(goal.minutes)||goal.minutes<1||goal.minutes>1440||!Number.isInteger(goal.topics)||goal.topics<1||goal.topics>10000||!goal.studyDays.length||goal.studyDays.some(d=>!Number.isInteger(d)||d<0||d>6)||new Set(goal.studyDays).size!==goal.studyDays.length)return;const h=get().habits;update({habits:{...h,goals:scheduleGoal(h.goals,goal,dayKey(new Date(),h.timeZone))}});},
    setTheme(theme){update({theme});},
    setActivePath(activePath){update({activePath});},
    toggleCustomCourse(id){if(!courses.some(c=>c.id===id))return;const old=get().customCourses;update({customCourses:old.includes(id)?old.filter(c=>c!==id):[...old,id]});}
  };
});
