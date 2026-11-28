import { setupHabits } from '../domain/activity/initialSetup';
import { paths } from '../services/pathService';
import {dayKey,scheduleGoal,isDay,type Goal,type StudySession} from '../domain/activity/habits';
import { create } from 'zustand';
import { load, writeSnapshot, freshData, parseSavedData, type SavedData, type Theme } from '../services/storageService';
import { allTopics, courses, topicIds } from '../services/curriculumService';
interface LearningState extends SavedData {
  warning:string|null; storageBlocked:boolean; dataRevision:number; restoreData:(data:SavedData)=>string|null; resetData:()=>string|null; exportData:()=>SavedData; toggleTopic:(id:string,prior?:boolean)=>void;
  setResumeTopic:(id:string)=>void;
  logSession:(session:Omit<StudySession,'id'|'createdAt'>)=>boolean;
  deleteSession:(id:string)=>void;
  setGoal:(goal:Omit<Goal,'effectiveFrom'>)=>void;
  finishSetup:(settings?:{pathId:string;goal:Omit<Goal,'effectiveFrom'>})=>string|null;
  setTheme:(theme:Theme)=>void; setActivePath:(id:string)=>void;
  toggleCustomCourse:(id:string)=>void;
}
const loaded=load();
function write(data:SavedData,expected:string|null,recover=false){try{return writeSnapshot(window.localStorage,data,expected,recover);}catch{return {ok:false as const,message:'Browser storage is unavailable.'};}}
export const useLearningStore=create<LearningState>((set,get)=>{
  let expectedRaw=loaded.raw,blocked=loaded.blocked;
  function snapshot():SavedData {
    const {completed,theme,prior,activePath,customCourses,lastStudied,resumeTopicId,habits,onboardingDone}=get();
    return {completed,theme,prior,activePath,customCourses,lastStudied,resumeTopicId,habits,onboardingDone};
  }
  function persist(data:SavedData,recover=false):string|null {
    if(blocked&&!recover)return 'Automatic saving is blocked. Restore a backup or reload after resolving the storage problem.';
    const result=write(data,expectedRaw,recover);
    if(!result.ok){set({warning:result.message});return result.message;}
    expectedRaw=result.raw;blocked=false;set({...data,warning:null,storageBlocked:false});return null;
  }
  function update(patch:Partial<SavedData>) {
    const data={...snapshot(),...patch};
    const error=persist(data);
    if(error)set({...data,warning:error});
  }
  let initialWarning=loaded.warning;
  if(!blocked){const result=write(loaded.data,expectedRaw);if(result.ok)expectedRaw=result.raw;else initialWarning=result.message;}
  return {...loaded.data,warning:initialWarning,storageBlocked:blocked,dataRevision:0,
    exportData:snapshot,
    restoreData(data){try{const error=persist(parseSavedData(data),true);if(!error)set({dataRevision:get().dataRevision+1});return error;}catch{return 'Invalid backup data.';}},
    resetData(){const error=persist({...freshData(),theme:get().theme},true);if(!error)set({dataRevision:get().dataRevision+1});return error;},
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
    finishSetup(settings){
      const data=snapshot();
      if(!settings)return persist({...data,onboardingDone:true});
      if(!paths.some(p=>p.id===settings.pathId)&&settings.pathId!=='custom')return 'Choose a valid learning path.';
      try{return persist({...data,onboardingDone:true,activePath:settings.pathId,habits:setupHabits(data.habits,settings.goal,new Date(),data.onboardingDone||Object.keys(data.completed).length>0||!!data.resumeTopicId)});}catch{return 'Choose a valid goal and at least one study day.';}
    },
    setTheme(theme){update({theme});},
    setActivePath(activePath){update({activePath});},
    toggleCustomCourse(id){if(!courses.some(c=>c.id===id))return;const old=get().customCourses;update({customCourses:old.includes(id)?old.filter(c=>c!==id):[...old,id]});}
  };
});
